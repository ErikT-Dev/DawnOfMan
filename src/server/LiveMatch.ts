import { sharedViewOf } from "../rules/sharedViewOf";
import type { ReasonCode } from "../shared/ReasonCode";
import type { SessionToken } from "../shared/SessionToken";
import type { ServerMessage } from "../shared/ServerMessage";
import type { AccountId } from "../shared/AccountId";
import { actionsPerDayOf } from "./actionsPerDayOf";
import { attachmentOf } from "./attachmentOf";
import { awaySeatsOf } from "./awaySeatsOf";
import { BotPlayers } from "./BotPlayers";
import { clockScaleOf } from "./clockScaleOf";
import type { ClosedMatch } from "./ClosedMatch";
import { closedMatchOf } from "./closedMatchOf";
import type { CloseVote } from "./CloseVote";
import type { CloseVoteIntent } from "./CloseVoteIntent";
import { CloseVotes } from "./CloseVotes";
import { connectedOthersOf } from "./connectedOthersOf";
import type { DayActions } from "./DayActions";
import { earlierOf } from "./earlierOf";
import { EveryoneAway } from "./EveryoneAway";
import { firstViewsOf } from "./firstViewsOf";
import { forgetAbsences } from "./forgetAbsences";
import { handleRoomMessage } from "./handleRoomMessage";
import { hasWaitedInRoom } from "./hasWaitedInRoom";
import { isMatchEndKept } from "./isMatchEndKept";
import { isOpen } from "./isOpen";
import { leaveRoomMatch } from "./leaveRoomMatch";
import { leaversIn } from "./leaversIn";
import { LeaversToNote } from "./LeaversToNote";
import { makeClosing } from "./makeClosing";
import { makeContinuing } from "./makeContinuing";
import { makeDueTimeOuts } from "./makeDueTimeOuts";
import type { MatchStage } from "./MatchStage";
import { matchStageOf } from "./matchStageOf";
import { memoryFromStorage } from "./memoryFromStorage";
import { NO_DAY_ACTIONS } from "./NO_DAY_ACTIONS";
import { nextAlarmOf } from "./nextAlarmOf";
import { noticeAwaySeats } from "./noticeAwaySeats";
import { playersStillIn } from "./playersStillIn";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMemory } from "./RoomMemory";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import { saveAcceptedAction } from "./saveAcceptedAction";
import { saveStartedMatch } from "./saveStartedMatch";
import { sendMessage } from "./sendMessage";
import { sendViews } from "./sendViews";
import { setAlarmTo } from "./setAlarmTo";
import type { StartMatch } from "./StartMatch";
import { TIME_OUTS_PER_ALARM_RUN } from "./TIME_OUTS_PER_ALARM_RUN";
import type { ViewDelivery } from "./ViewDelivery";
import { viewMessageFor } from "./viewMessageFor";
import { withEarlierResultOf } from "./withEarlierResultOf";

export class LiveMatch {
  private memory: RoomMemory | null = null;
  private readonly bots = new BotPlayers();
  private readonly everyoneAway: EveryoneAway;
  private readonly closeVotes: CloseVotes;

  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
  ) {
    this.everyoneAway = new EveryoneAway(ctx.storage.sql);
    this.closeVotes = new CloseVotes(ctx.storage.sql);
  }

  readonly stage = (): MatchStage => matchStageOf(this.memory);

  readonly closed = (): ClosedMatch | null => closedMatchOf(this.memory);

  readonly leavers = (): ReadonlyArray<AccountId> =>
    this.memory === null ? [] : leaversIn(this.memory.room).map(({ account }) => account);

  readonly stillIn = (): ReadonlyArray<AccountId> =>
    this.memory === null ? [] : playersStillIn(this.memory.room).map(({ account }) => account);

  readonly closeVote = (): CloseVote | null =>
    this.stage() === "running" ? this.closeVotes.current(Date.now()) : null;

  readonly roundOfCloseVoteBy = (account: AccountId): number | null =>
    this.stage() === "running" ? this.closeVotes.roundOfCallBy(account) : null;

  readonly dayActions = (): DayActions => this.memory?.room.dayActions ?? NO_DAY_ACTIONS;

  readonly start: StartMatch = async (accounts, dayActions) => {
    if (this.memory !== null && !this.isReadyForNextMatch()) {
      await this.continueAfterWaiting(dayActions);
      return this.memory.room.players.map(({ seat, account }) => ({ seat, account }));
    }
    const { storage } = this.ctx;
    const { setup, room } = saveStartedMatch(storage, accounts, clockScaleOf(this.env), dayActions);
    this.open({ room, actionCount: 0 });
    sendViews(this.ctx, room, firstViewsOf(this.withCurrentAwaySeats(room), Date.now()));
    await this.moveAlarmToNextDeadline();
    return setup.seats;
  };

  readonly forget = (): void => {
    this.memory = null;
  };

  loadSaved(): void {
    this.open(memoryFromStorage(this.ctx.storage.sql));
  }

  players(): ReadonlyArray<AccountId> | null {
    return this.memory?.room.players.map(({ account }) => account) ?? null;
  }

  answer(connection: WebSocket, raw: string, receivedAt: number): ServerMessage | null {
    this.catchUp(receivedAt);
    if (this.memory === null || this.stage() === "closed") {
      return null;
    }
    const { account, token } = attachmentOf(connection);
    const outcome = handleRoomMessage(
      withEarlierResultOf(this.ctx.storage.sql, this.memory.room, raw, account),
      raw,
      (sent: SessionToken) => (sent === token ? account : null),
      receivedAt,
      actionsPerDayOf(this.env),
    );
    this.keep(outcome);
    sendMessage(connection, outcome.reply);
    sendViews(this.ctx, outcome.room, outcome.views);
    return outcome.reply;
  }

  noticeAwaySeats(closing: WebSocket | null): ReadonlyArray<ViewDelivery> {
    if (this.memory === null || this.stage() === "closed") {
      return [];
    }
    const awaySeats = awaySeatsOf(this.memory.room, this.ctx.getWebSockets(), closing);
    const { room, views } = noticeAwaySeats(this.memory.room, awaySeats, Date.now());
    this.memory = { ...this.memory, room };
    this.noticeEveryoneAway();
    sendViews(this.ctx, room, views);
    return views;
  }

  sendViewsOnConnect(connection: WebSocket): void {
    const viewer = attachmentOf(connection).account;
    const player = this.memory?.room.players.find(({ account }) => account === viewer);
    if (player === undefined || !isOpen(connection)) {
      return;
    }
    if (
      this.noticeAwaySeats(null).length > 0 ||
      this.memory === null ||
      this.stage() === "closed"
    ) {
      return;
    }
    const { state, awaySeats } = this.memory.room;
    sendMessage(
      connection,
      viewMessageFor(state, player, Date.now(), sharedViewOf(state, awaySeats)),
    );
  }

  catchUp(now: number): void {
    while (this.catchUpSome(now) === TIME_OUTS_PER_ALARM_RUN);
  }

  catchUpSome(now: number): number {
    if (this.memory === null || this.stage() !== "running") {
      return 0;
    }
    const closesAt = this.everyoneAway.closesAt(this.memory.room);
    const isClosingDue = closesAt !== null && closesAt <= now;
    const until = isClosingDue ? closesAt : now;
    const timeOuts = makeDueTimeOuts(this.memory.room, until, TIME_OUTS_PER_ALARM_RUN);
    this.keepAndSend(timeOuts);
    if (isClosingDue && timeOuts.length < TIME_OUTS_PER_ALARM_RUN) {
      this.close(closesAt);
    }
    return timeOuts.length;
  }

  takeCloseVote(account: AccountId, intent: CloseVoteIntent, now: number): ReasonCode | null {
    if (this.memory === null || this.stage() !== "running") {
      return intent.type === "call_close_vote" ? "not_a_player" : "no_question_open";
    }
    const room = this.withCurrentAwaySeats(this.memory.room);
    if (!playersStillIn(room).some((player) => player.account === account)) {
      return "not_a_player";
    }
    const refusal =
      intent.type === "call_close_vote"
        ? this.closeVotes.call(
            {
              caller: account,
              round: room.state.round,
              asked: connectedOthersOf(room, account),
            },
            now,
          )
        : this.closeVotes.answer(account, intent.answer, now);
    if (this.closeVotes.isAcceptedByAll()) {
      this.close(now);
    }
    return refusal;
  }

  leave(accounts: ReadonlyArray<AccountId>, now: number): void {
    this.endOverdueCloseVote(now);
    const outcome = this.memory && leaveRoomMatch(this.memory.room, accounts, now);
    if (outcome !== null) {
      this.goOnWithout(accounts, outcome, now);
    }
    const leavers = this.leavers().filter((account) => accounts.includes(account));
    new LeaversToNote(this.ctx.storage.sql).keep(leavers);
  }

  endOverdueCloseVote(now: number): boolean {
    const endsAt = this.closeVotes.endsAt();
    const isOverdue = endsAt !== null && endsAt <= now;
    if (isOverdue) {
      this.closeVotes.end();
    }
    return isOverdue;
  }

  close(closesAt: number): void {
    if (this.memory !== null && this.stage() === "running") {
      this.keepAndSend([makeClosing(this.memory.room, closesAt)]);
      this.everyoneAway.forget();
      this.closeVotes.end();
      forgetAbsences(this.ctx.storage.sql);
    }
  }

  makeBotActions(now: number): void {
    if (this.memory !== null && this.stage() === "running") {
      this.keepAndSend(this.bots.act(this.memory.room, now));
    }
  }

  async moveAlarmToNextDeadline(whenOverdue = 0): Promise<void> {
    await setAlarmTo(this.ctx.storage, this.nextAlarmAt(Date.now(), whenOverdue));
  }

  private nextAlarmAt(now: number, whenOverdue: number): number | null {
    if (this.memory === null) {
      return null;
    }
    const { room } = this.memory;
    const nextChangeAt = earlierOf(this.everyoneAway.closesAt(room), this.closeVotes.endsAt());
    return earlierOf(
      nextAlarmOf(room.state, { nextChangeAt, now, whenOverdue }),
      this.bots.actAt(room, now),
    );
  }

  private open(memory: RoomMemory): void {
    this.memory = { ...memory, room: this.withCurrentAwaySeats(memory.room) };
    this.everyoneAway.load();
    this.closeVotes.load();
    this.noticeEveryoneAway();
  }

  private noticeEveryoneAway(): void {
    if (this.memory !== null && this.stage() === "running") {
      this.everyoneAway.notice(this.memory.room, Date.now());
    }
  }

  private goOnWithout(
    leavers: ReadonlyArray<AccountId>,
    outcome: RoomMessageOutcome,
    now: number,
  ): void {
    const wasClosed = this.stage() === "closed";
    this.keep(outcome);
    if (!wasClosed || this.stage() === "over") {
      sendViews(this.ctx, outcome.room, outcome.views);
    }
    this.closeVotes.removeLeavers(leavers);
    if (this.closeVotes.isAcceptedByAll()) {
      this.close(now);
    }
    if (this.stage() === "over") {
      this.closeVotes.end();
    }
    this.noticeEveryoneAway();
  }

  private async continueAfterWaiting(dayActions: DayActions): Promise<void> {
    const { sql } = this.ctx.storage;
    if (this.memory === null || this.stage() !== "closed" || !hasWaitedInRoom(sql)) {
      return;
    }
    const room = this.withCurrentAwaySeats({ ...this.memory.room, dayActions });
    this.keepAndSend([makeContinuing(room, Date.now())]);
    forgetAbsences(sql);
    this.noticeEveryoneAway();
    await this.moveAlarmToNextDeadline();
  }

  private keepAndSend(outcomes: ReadonlyArray<RoomMessageOutcome>): void {
    for (const outcome of outcomes) {
      this.keep(outcome);
      sendViews(this.ctx, outcome.room, outcome.views);
    }
  }

  private isReadyForNextMatch(): boolean {
    return this.stage() === "over" && isMatchEndKept(this.ctx.storage.sql);
  }

  private withCurrentAwaySeats(room: RoomMatch): RoomMatch {
    return { ...room, awaySeats: awaySeatsOf(room, this.ctx.getWebSockets()) };
  }

  private keep(outcome: RoomMessageOutcome): void {
    if (this.memory === null) {
      return;
    }
    const { accepted } = outcome;
    if (accepted === null) {
      this.memory = { ...this.memory, room: outcome.room };
      return;
    }
    const memory = { room: outcome.room, actionCount: this.memory.actionCount + 1 };
    this.ctx.storage.transactionSync(() => {
      saveAcceptedAction(this.ctx.storage.sql, memory, accepted);
    });
    this.memory = memory;
  }
}
