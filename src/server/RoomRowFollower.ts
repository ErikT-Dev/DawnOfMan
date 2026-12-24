import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import type { RematchMessage } from "../shared/RematchMessage";
import type { ServerMessage } from "../shared/ServerMessage";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";
import { acceptedMessage } from "./acceptedMessage";
import type { AccountId } from "./AccountId";
import { accountsIn } from "./accountsIn";
import { attachmentOf } from "./attachmentOf";
import { chatHistoryFor } from "./chatHistoryFor";
import { claimRematch } from "./claimRematch";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { currentRematchQuestion } from "./currentRematchQuestion";
import { deleteChat } from "./deleteChat";
import { deleteExpiredReplays } from "./deleteExpiredReplays";
import { ENDED_ROOM_LASTS_MS } from "./ENDED_ROOM_LASTS_MS";
import { findRoom } from "./findRoom";
import { finishStart } from "./finishStart";
import { forgetMatch } from "./forgetMatch";
import { freeClosedRoom } from "./freeClosedRoom";
import { isOpen } from "./isOpen";
import { keepAbsences } from "./keepAbsences";
import { keepReplay } from "./keepReplay";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import type { MatchStage } from "./MatchStage";
import { nextRemovalOf } from "./nextRemovalOf";
import { nextReplayExpiryOf } from "./nextReplayExpiryOf";
import { noteMatchEnd } from "./noteMatchEnd";
import { noteChatPlayers } from "./noteChatPlayers";
import { openStartQuestion } from "./openStartQuestion";
import { playerInRoom } from "./playerInRoom";
import { refreshPublicRooms } from "./refreshPublicRooms";
import { rejectedMessage } from "./rejectedMessage";
import { removeWithRejoinWait } from "./removeWithRejoinWait";
import type { RoomEvent } from "./RoomEvent";
import { roomViewMessage } from "./roomViewMessage";
import type { RoomStep } from "./RoomStep";
import { sendMessage } from "./sendMessage";
import { setAlarmTo } from "./setAlarmTo";
import type { SettledRoom } from "./SettledRoom";
import type { StartMatch } from "./StartMatch";
import type { StoredRoom } from "./StoredRoom";
import { takeRematchIntent } from "./takeRematchIntent";
import { UpdateQueue } from "./UpdateQueue";
import type { WaitingRoomRemoval } from "./WaitingRoomRemoval";

const RETRY_PAUSE_MS = 60_000;
const MOST_CHANGES_AT_ONCE = 20;
const CHANGED: RoomStep = { kind: "changed", unanswering: [] };

type FollowerMatch = {
  readonly stage: () => MatchStage;
  readonly start: StartMatch;
  readonly forget: () => void;
};

function isFull({ players, size }: StoredRoom): boolean {
  return players.length >= size;
}

function earlierOf(first: number | null, second: number | null): number | null {
  return first === null || second === null ? (first ?? second) : Math.min(first, second);
}

function publicListingOf(room: StoredRoom | null): string {
  return room === null || room.askedAt !== null
    ? "not listed"
    : JSON.stringify([room.size, room.players]);
}

export class RoomRowFollower {
  private readonly updates = new UpdateQueue();
  private latestRow: string | null = null;
  private latestPublicListing: string | null = null;

  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
    private readonly match: FollowerMatch,
  ) {}

  async follow(event: RoomEvent = {}): Promise<void> {
    await this.update(async () => this.readRow(event));
  }

  async takeRematch(
    account: AccountId,
    message: RematchMessage,
  ): Promise<ReadonlyArray<ServerMessage>> {
    const { actionId } = message;
    let reply: ServerMessage = rejectedMessage(actionId, "not_saved");
    await this.update(async () => {
      await this.readRow({});
      const { id } = this.ctx;
      const room = id.name === undefined ? null : await findRoom(this.env.DB, { id: id.name });
      const stores = { db: this.env.DB, sql: this.ctx.storage.sql };
      const refusal = await takeRematchIntent(stores, room, account, message);
      if (refusal !== null) {
        reply = rejectedMessage(actionId, refusal);
        return;
      }
      reply = acceptedMessage(actionId);
      await this.readRow({});
    });
    return [reply];
  }

  private async update(change: () => Promise<void>): Promise<void> {
    await this.updates.afterEarlier(async () => {
      try {
        await change();
      } catch (error) {
        this.latestRow = null;
        console.error("A room could not follow its row.", error);
        await this.tryAgainLater();
      }
    });
  }

  private async readRow(event: RoomEvent): Promise<void> {
    const roomId = this.ctx.id.name;
    if (roomId === undefined) {
      return;
    }
    const { sql } = this.ctx.storage;
    await deleteExpiredReplays(this.env.DB, sql, roomId, Date.now());
    const settled = await this.settle(roomId, event.closing ?? null);
    this.turnAwayOthers(settled, event.newcomer);
    if (settled.room !== null) {
      this.sendRoom(settled.room, event.newcomer);
    }
    const stage = this.match.stage();
    if (stage === "running") {
      return;
    }
    if (settled.room === null) {
      await this.emptyStorage();
    }
    await setAlarmTo(this.ctx.storage, earlierOf(settled.nextChangeAt, nextReplayExpiryOf(sql)));
    if (stage === "none") {
      await this.tellPublicList(settled.room);
    }
  }

  private async emptyStorage(): Promise<void> {
    const { sql } = this.ctx.storage;
    forgetMatch(sql);
    this.match.forget();
    deleteChat(sql);
    if (nextReplayExpiryOf(sql) === null) {
      await this.ctx.storage.deleteAll();
    }
  }

  private async tellPublicList(room: StoredRoom | null): Promise<void> {
    const listing = publicListingOf(room);
    if (room?.isPublic === false || listing === this.latestPublicListing) {
      return;
    }
    this.latestPublicListing = listing;
    await refreshPublicRooms(this.env);
  }

  private async settle(
    roomId: string,
    closing: WebSocket | null,
    unanswering: ReadonlyArray<AccountId> = [],
    changesLeft = MOST_CHANGES_AT_ONCE,
  ): Promise<SettledRoom> {
    if (changesLeft === 0) {
      throw new Error("the room's row did not settle");
    }
    const room = await findRoom(this.env.DB, { id: roomId });
    if (room === null || this.match.stage() === "running") {
      return { room, nextChangeAt: null, unanswering };
    }
    const step =
      room.state === "waiting"
        ? await this.stepWhileWaiting(room, closing, Date.now())
        : await this.stepAfterStart(room, Date.now());
    return step.kind === "settled"
      ? { room, nextChangeAt: step.nextChangeAt, unanswering }
      : this.settle(roomId, closing, [...unanswering, ...step.unanswering], changesLeft - 1);
  }

  private async stepWhileWaiting(
    room: StoredRoom,
    closing: WebSocket | null,
    now: number,
  ): Promise<RoomStep> {
    if (isFull(room) && room.askedAt === null) {
      await openStartQuestion(this.env.DB, room.id, now);
      return CHANGED;
    }
    const connected = connectedAccountsOf(this.ctx.getWebSockets(), closing);
    const away = accountsIn(room).filter((account) => !connected.includes(account));
    const absences = keepAbsences(this.ctx.storage.sql, away, now);
    const removal = nextRemovalOf(room, absences);
    if (removal === null || removal.at > now) {
      return { kind: "settled", nextChangeAt: removal?.at ?? null };
    }
    await this.remove(room.id, removal, now);
    return removal.kind === "away"
      ? CHANGED
      : {
          kind: "changed",
          unanswering: accountsIn(room).filter((account) => !room.accepted.includes(account)),
        };
  }

  private async stepAfterStart(room: StoredRoom, now: number): Promise<RoomStep> {
    if (room.state === "ended") {
      return this.stepAfterMatch(room, now);
    }
    await finishStart(this.env, room, this.match.start);
    if (this.match.stage() === "over") {
      const endedAt = keepReplay(this.ctx.storage.sql, room.code, now);
      await noteMatchEnd(this.env, room, endedAt);
    }
    return CHANGED;
  }

  private async stepAfterMatch(room: StoredRoom, now: number): Promise<RoomStep> {
    const rematch = currentRematchQuestion(this.ctx.storage.sql, room, now);
    if (rematch?.isAcceptedByAll === true) {
      await claimRematch(this.env.DB, room);
      return CHANGED;
    }
    const closesAt = (room.endedAt ?? 0) + ENDED_ROOM_LASTS_MS;
    if (closesAt > now) {
      return { kind: "settled", nextChangeAt: earlierOf(closesAt, rematch?.endsAt ?? null) };
    }
    await freeClosedRoom(this.env, room.id);
    return CHANGED;
  }

  private async remove(roomId: string, removal: WaitingRoomRemoval, now: number): Promise<void> {
    if (removal.kind === "away") {
      const player = playerInRoom(removal.account, roomId);
      await this.env.DB.batch([...leaveUnlessPlaying(this.env.DB, player)]);
      return;
    }
    await removeWithRejoinWait(this.env.DB, { roomId, now, declinedBy: null });
  }

  private turnAwayOthers(
    { room, unanswering }: SettledRoom,
    newcomer: WebSocket | undefined,
  ): void {
    if (room === null && this.match.stage() === "running") {
      return;
    }
    const players = room === null ? [] : accountsIn(room);
    for (const connection of this.ctx.getWebSockets().filter(isOpen)) {
      const { account } = attachmentOf(connection);
      if (players.includes(account)) {
        continue;
      }
      if (connection === newcomer) {
        sendMessage(connection, rejectedMessage(null, "not_in_room"));
      }
      if (unanswering.includes(account)) {
        connection.close(START_NOT_ACCEPTED_CODE, "start_not_accepted");
      } else {
        connection.close(LEFT_ROOM_CODE, "left_room");
      }
    }
  }

  private sendRoom(room: StoredRoom, newcomer: WebSocket | undefined): void {
    const now = Date.now();
    const { sql } = this.ctx.storage;
    const rematch = currentRematchQuestion(sql, room, now);
    const chatPlayers = noteChatPlayers(sql, room.players);
    const row = JSON.stringify([room, rematch]);
    const isChanged = row !== this.latestRow;
    this.latestRow = row;
    for (const connection of this.ctx.getWebSockets().filter(isOpen)) {
      if (isChanged || connection === newcomer) {
        const viewer = attachmentOf(connection).account;
        sendMessage(connection, roomViewMessage(room, viewer, now, { rematch, chatPlayers }));
        if (connection === newcomer) {
          sendMessage(connection, chatHistoryFor(sql, viewer));
        }
      }
    }
  }

  private async tryAgainLater(): Promise<void> {
    if (this.match.stage() === "running") {
      return;
    }
    const alarm = await this.ctx.storage.getAlarm();
    const retryAt = Date.now() + RETRY_PAUSE_MS;
    await setAlarmTo(this.ctx.storage, Math.min(alarm ?? retryAt, retryAt));
  }
}
