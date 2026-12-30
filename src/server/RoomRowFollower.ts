import type { RematchMessage } from "../shared/RematchMessage";
import type { ServerMessage } from "../shared/ServerMessage";
import { acceptedMessage } from "./acceptedMessage";
import type { AccountId } from "../shared/AccountId";
import { accountsIn } from "./accountsIn";
import { attachmentOf } from "./attachmentOf";
import { askToStart } from "./askToStart";
import { chatHistoryFor } from "./chatHistoryFor";
import { chatPlacesOf } from "./chatPlacesOf";
import { claimRematch } from "./claimRematch";
import type { ClosedMatch } from "./ClosedMatch";
import type { CloseVote } from "./CloseVote";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { currentRematchQuestion } from "./currentRematchQuestion";
import type { DayActions } from "./DayActions";
import { DeletedPlayers } from "./DeletedPlayers";
import { deleteChat } from "./deleteChat";
import { deleteExpiredReplays } from "./deleteExpiredReplays";
import { earlierOf } from "./earlierOf";
import { ENDED_ROOM_LASTS_MS } from "./ENDED_ROOM_LASTS_MS";
import { findRoom } from "./findRoom";
import { finishStart } from "./finishStart";
import { forgetAbsences } from "./forgetAbsences";
import { forgetMatch } from "./forgetMatch";
import { freeClosedRoom } from "./freeClosedRoom";
import { freeExpiredSavedGame } from "./freeExpiredSavedGame";
import { hasWaitedInRoom } from "./hasWaitedInRoom";
import { isBot } from "./isBot";
import { isContinuing } from "./isContinuing";
import { isReadyToAsk } from "./isReadyToAsk";
import { isOpen } from "./isOpen";
import { isOpenRoom } from "./isOpenRoom";
import { keepAbsences } from "./keepAbsences";
import { keepReplay } from "./keepReplay";
import { LeaversToNote } from "./LeaversToNote";
import { leaveUnlessPlaying } from "./leaveUnlessPlaying";
import { matchRecordOf } from "./matchRecordOf";
import type { MatchStage } from "./MatchStage";
import { nextRemovalOf } from "./nextRemovalOf";
import { nextReplayExpiryOf } from "./nextReplayExpiryOf";
import { noteMatchClosed } from "./noteMatchClosed";
import { noteMatchEnd } from "./noteMatchEnd";
import { noteChatPlayers } from "./noteChatPlayers";
import type { OpenRoom } from "./OpenRoom";
import { playerInRoom } from "./playerInRoom";
import { PublicRoomsNews } from "./PublicRoomsNews";
import { rejectedMessage } from "./rejectedMessage";
import { removeWithRejoinWait } from "./removeWithRejoinWait";
import { RETRY_PAUSE_MS } from "./RETRY_PAUSE_MS";
import type { RemovedPlayer } from "./RemovedPlayer";
import type { RoomEvent } from "./RoomEvent";
import { roomViewMessage } from "./roomViewMessage";
import type { RoomStep } from "./RoomStep";
import { sendMessage } from "./sendMessage";
import { setAlarmTo } from "./setAlarmTo";
import { SavedGameNews } from "./SavedGameNews";
import type { SettledRoom } from "./SettledRoom";
import type { StartMatch } from "./StartMatch";
import type { StoredRoom } from "./StoredRoom";
import { takeRematchIntent } from "./takeRematchIntent";
import { turnAwayOthers } from "./turnAwayOthers";
import { unansweringIn } from "./unansweringIn";
import { UpdateQueue } from "./UpdateQueue";
import type { WaitingRoomRemoval } from "./WaitingRoomRemoval";

const MOST_CHANGES_AT_ONCE = 20;
const CHANGED: RoomStep = { kind: "changed", removed: [] };

type FollowerMatch = {
  readonly stage: () => MatchStage;
  readonly closed: () => ClosedMatch | null;
  readonly leavers: () => ReadonlyArray<AccountId>;
  readonly closeVote: () => CloseVote | null;
  readonly roundOfCloseVoteBy: (account: AccountId) => number | null;
  readonly dayActions: () => DayActions;
  readonly start: StartMatch;
  readonly forget: () => void;
} & ConstructorParameters<typeof DeletedPlayers>[1];

export class RoomRowFollower {
  readonly deletedPlayers: DeletedPlayers;
  private readonly updates = new UpdateQueue();
  private readonly savedGameNews: SavedGameNews;
  private readonly publicRoomsNews: PublicRoomsNews;
  private readonly leaversToNote: LeaversToNote;
  private latestRow: string | null = null;

  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
    private readonly match: FollowerMatch,
  ) {
    this.deletedPlayers = new DeletedPlayers(env, match);
    this.savedGameNews = new SavedGameNews(env);
    this.publicRoomsNews = new PublicRoomsNews(env);
    this.leaversToNote = new LeaversToNote(ctx.storage.sql);
  }

  async follow(event: RoomEvent = {}): Promise<void> {
    await this.update(async () => this.readRow(event));
  }

  hasLeaversToNote(): boolean {
    return this.leaversToNote.hasAny();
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
      const stores = { env: this.env, sql: this.ctx.storage.sql };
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
    if (event.isExpiryDue === true && this.match.stage() !== "running") {
      await freeExpiredSavedGame(this.ctx.storage, this.env, roomId);
    }
    await this.deletedPlayers.leave(roomId);
    await this.leaversToNote.note(this.env, roomId, this.match);
    const settled = await this.settle(roomId, event.closing ?? null);
    if (settled.room !== null || this.match.stage() !== "running") {
      turnAwayOthers(this.ctx.getWebSockets(), settled, event.newcomer, this.match.leavers());
    }
    if (isOpenRoom(settled.room)) {
      this.sendRoom(settled.room, event.newcomer);
    }
    const stage = this.match.stage();
    if (stage === "running") {
      return;
    }
    if (settled.room === null) {
      await this.emptyStorage();
    } else if (settled.room.state === "saved") {
      forgetAbsences(sql);
    }
    await setAlarmTo(this.ctx.storage, earlierOf(settled.nextChangeAt, nextReplayExpiryOf(sql)));
    await this.savedGameNews.tell(settled);
    if (stage === "none") {
      await this.publicRoomsNews.tell(settled.room);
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

  private async settle(
    roomId: string,
    closing: WebSocket | null,
    removed: ReadonlyArray<RemovedPlayer> = [],
    changesLeft = MOST_CHANGES_AT_ONCE,
  ): Promise<SettledRoom> {
    if (changesLeft === 0) {
      throw new Error("the room's row did not settle");
    }
    const room = await findRoom(this.env.DB, { id: roomId });
    const stage = this.match.stage();
    const isOver = stage === "over";
    if (room === null || (room.state === "saved" && !isOver) || stage === "running") {
      const hasMatchClosed = room?.state === "saved" && !hasWaitedInRoom(this.ctx.storage.sql);
      return { room, nextChangeAt: null, hasMatchClosed, removed };
    }
    const step =
      room.state === "waiting" && !(isOver && isContinuing(room))
        ? await this.stepWhileWaiting(room, closing, Date.now())
        : await this.stepAfterStart(room, Date.now());
    return step.kind === "settled"
      ? { room, nextChangeAt: step.nextChangeAt, hasMatchClosed: false, removed }
      : this.settle(roomId, closing, [...removed, ...step.removed], changesLeft - 1);
  }

  private async stepWhileWaiting(
    room: StoredRoom,
    closing: WebSocket | null,
    now: number,
  ): Promise<RoomStep> {
    if (isReadyToAsk(room)) {
      return { kind: "changed", removed: await askToStart(this.env, room.id, now) };
    }
    const connected = connectedAccountsOf(this.ctx.getWebSockets(), closing);
    const away = accountsIn(room).filter(
      (account) => !isBot(account) && !connected.includes(account),
    );
    const absences = keepAbsences(this.ctx.storage.sql, away, now);
    const removal = nextRemovalOf(room, absences);
    if (removal === null || removal.at > now) {
      return { kind: "settled", nextChangeAt: removal?.at ?? null };
    }
    await this.remove(room.id, removal, now);
    return removal.kind === "away" ? CHANGED : { kind: "changed", removed: unansweringIn(room) };
  }

  private async stepAfterStart(room: StoredRoom, now: number): Promise<RoomStep> {
    if (room.state === "ended") {
      return this.stepAfterMatch(room, now);
    }
    await finishStart(this.env, room, this.match.start);
    const closed = this.match.closed();
    if (closed !== null) {
      await noteMatchClosed(this.env, room.id, closed, this.match.dayActions());
    } else if (this.match.stage() === "over") {
      const { sql } = this.ctx.storage;
      const endedAt = keepReplay(sql, room.code, now);
      await noteMatchEnd(this.env, room, matchRecordOf(sql, endedAt), this.match.dayActions());
    }
    return CHANGED;
  }

  private async stepAfterMatch(room: StoredRoom, now: number): Promise<RoomStep> {
    const rematch = currentRematchQuestion(this.ctx.storage.sql, room, now);
    if (rematch?.isAcceptedByAll === true) {
      if (!(await claimRematch(this.env, room, now))) {
        this.ctx.storage.sql.exec("DELETE FROM rematch_question");
      }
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

  private sendRoom(room: OpenRoom, newcomer: WebSocket | undefined): void {
    const now = Date.now();
    const { sql } = this.ctx.storage;
    const rematch = currentRematchQuestion(sql, room, now);
    const closeVote = this.match.closeVote();
    const leavers = this.match.leavers();
    const chatPlayers = noteChatPlayers(sql, chatPlacesOf(room, leavers));
    const rounds = room.players.map(({ account }) => this.match.roundOfCloseVoteBy(account));
    const row = JSON.stringify([room, rematch, closeVote, rounds]);
    const isChanged = row !== this.latestRow;
    this.latestRow = row;
    for (const connection of this.ctx.getWebSockets().filter(isOpen)) {
      if (isChanged || connection === newcomer) {
        const viewer = attachmentOf(connection).account;
        const seenVote = leavers.includes(viewer) ? null : closeVote;
        const calledCloseVoteInRound = leavers.includes(viewer)
          ? null
          : this.match.roundOfCloseVoteBy(viewer);
        const own = { rematch, closeVote: seenVote, calledCloseVoteInRound, chatPlayers };
        sendMessage(connection, roomViewMessage(room, viewer, now, own));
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
