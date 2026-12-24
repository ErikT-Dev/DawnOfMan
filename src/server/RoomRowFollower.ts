import { LEFT_ROOM_CODE } from "../shared/LEFT_ROOM_CODE";
import { START_NOT_ACCEPTED_CODE } from "../shared/START_NOT_ACCEPTED_CODE";
import type { AccountId } from "./AccountId";
import { attachmentOf } from "./attachmentOf";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { findRoom } from "./findRoom";
import { finishStart } from "./finishStart";
import { isOpen } from "./isOpen";
import { keepAbsences } from "./keepAbsences";
import { leaveWaitingRoom } from "./leaveWaitingRoom";
import { nextRemovalOf } from "./nextRemovalOf";
import { openStartQuestion } from "./openStartQuestion";
import { playerInRoom } from "./playerInRoom";
import { refreshPublicRooms } from "./refreshPublicRooms";
import { rejectedMessage } from "./rejectedMessage";
import { removeWithRejoinWait } from "./removeWithRejoinWait";
import type { RoomEvent } from "./RoomEvent";
import { roomViewMessage } from "./roomViewMessage";
import { sendMessage } from "./sendMessage";
import { setAlarmTo } from "./setAlarmTo";
import type { SettledRoom } from "./SettledRoom";
import type { StartMatch } from "./StartMatch";
import type { StoredRoom } from "./StoredRoom";
import { UpdateQueue } from "./UpdateQueue";
import type { WaitingRoomRemoval } from "./WaitingRoomRemoval";

const RETRY_PAUSE_MS = 60_000;
const MOST_CHANGES_AT_ONCE = 20;

type FollowerMatch = {
  readonly isRunning: () => boolean;
  readonly start: StartMatch;
};

function isFull({ players, size }: StoredRoom): boolean {
  return players.length >= size;
}

function accountsOf({ players }: StoredRoom): ReadonlyArray<AccountId> {
  return players.map(({ account }) => account);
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
    await this.updates.afterEarlier(async () => {
      try {
        await this.readRow(event);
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
    const settled = await this.settle(roomId, event.closing ?? null);
    this.turnAwayOthers(settled, event.newcomer);
    if (settled.room !== null) {
      this.sendRoom(settled.room, event.newcomer);
    }
    if (this.match.isRunning()) {
      return;
    }
    await setAlarmTo(this.ctx.storage, settled.nextRemovalAt);
    if (settled.room === null) {
      await this.ctx.storage.deleteAll();
    }
    await this.tellPublicList(settled.room);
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
    if (room === null || this.match.isRunning()) {
      return { room, nextRemovalAt: null, unanswering };
    }
    if (room.state === "running") {
      await finishStart(this.env, room, this.match.start);
      return this.settle(roomId, closing, unanswering, changesLeft - 1);
    }
    const now = Date.now();
    if (isFull(room) && room.askedAt === null) {
      await openStartQuestion(this.env.DB, roomId, now);
      return this.settle(roomId, closing, unanswering, changesLeft - 1);
    }
    const connected = connectedAccountsOf(this.ctx.getWebSockets(), closing);
    const away = accountsOf(room).filter((account) => !connected.includes(account));
    const absences = keepAbsences(this.ctx.storage.sql, away, now);
    const removal = nextRemovalOf(room, absences);
    if (removal === null || removal.at > now) {
      return { room, nextRemovalAt: removal?.at ?? null, unanswering };
    }
    await this.remove(roomId, removal, now);
    const without =
      removal.kind === "away"
        ? []
        : accountsOf(room).filter((account) => !room.accepted.includes(account));
    return this.settle(roomId, closing, [...unanswering, ...without], changesLeft - 1);
  }

  private async remove(roomId: string, removal: WaitingRoomRemoval, now: number): Promise<void> {
    if (removal.kind === "away") {
      const player = playerInRoom(removal.account, roomId);
      await this.env.DB.batch([...leaveWaitingRoom(this.env.DB, player)]);
      return;
    }
    await removeWithRejoinWait(this.env.DB, { roomId, now, declinedBy: null });
  }

  private turnAwayOthers(
    { room, unanswering }: SettledRoom,
    newcomer: WebSocket | undefined,
  ): void {
    if (room === null && this.match.isRunning()) {
      return;
    }
    const players = room === null ? [] : accountsOf(room);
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
    const row = JSON.stringify(room);
    const isChanged = row !== this.latestRow;
    this.latestRow = row;
    const now = Date.now();
    for (const connection of this.ctx.getWebSockets().filter(isOpen)) {
      if (isChanged || connection === newcomer) {
        sendMessage(connection, roomViewMessage(room, attachmentOf(connection).account, now));
      }
    }
  }

  private async tryAgainLater(): Promise<void> {
    if (this.match.isRunning()) {
      return;
    }
    const alarm = await this.ctx.storage.getAlarm();
    const retryAt = Date.now() + RETRY_PAUSE_MS;
    await setAlarmTo(this.ctx.storage, Math.min(alarm ?? retryAt, retryAt));
  }
}
