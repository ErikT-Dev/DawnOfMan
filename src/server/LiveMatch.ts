import { sharedViewOf } from "../rules/sharedViewOf";
import type { SessionToken } from "../shared/SessionToken";
import type { ServerMessage } from "../shared/ServerMessage";
import type { AccountId } from "./AccountId";
import { attachmentOf } from "./attachmentOf";
import { awaySeatsOf } from "./awaySeatsOf";
import { BotPlayers } from "./BotPlayers";
import { clockScaleOf } from "./clockScaleOf";
import { firstViewsOf } from "./firstViewsOf";
import { forgetMatch } from "./forgetMatch";
import { handleRoomMessage } from "./handleRoomMessage";
import { isMatchEndKept } from "./isMatchEndKept";
import { isOpen } from "./isOpen";
import { makeDueTimeOuts } from "./makeDueTimeOuts";
import type { MatchStage } from "./MatchStage";
import { matchStageOf } from "./matchStageOf";
import { memoryFromStorage } from "./memoryFromStorage";
import { newSeed } from "./newSeed";
import { nextAlarmOf } from "./nextAlarmOf";
import { noticeAwaySeats } from "./noticeAwaySeats";
import type { RoomMemory } from "./RoomMemory";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import type { RoomSeat } from "./RoomSeat";
import { saveAcceptedAction } from "./saveAcceptedAction";
import { saveNewMatch } from "./saveNewMatch";
import { sendMessage } from "./sendMessage";
import { sendViews } from "./sendViews";
import { setAlarmTo } from "./setAlarmTo";
import { startRoomMatch } from "./startRoomMatch";
import { TIME_OUTS_PER_ALARM_RUN } from "./TIME_OUTS_PER_ALARM_RUN";
import type { ViewDelivery } from "./ViewDelivery";
import { viewMessageFor } from "./viewMessageFor";
import { withEarlierResultOf } from "./withEarlierResultOf";

export class LiveMatch {
  private memory: RoomMemory | null = null;
  private readonly bots = new BotPlayers();

  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
  ) {}

  readonly stage = (): MatchStage => matchStageOf(this.memory);

  readonly start = async (accounts: ReadonlyArray<AccountId>): Promise<ReadonlyArray<RoomSeat>> => {
    if (this.memory !== null && !this.isReadyForNextMatch()) {
      return this.memory.room.players.map(({ seat, account }) => ({ seat, account }));
    }
    const { sql } = this.ctx.storage;
    const seed = newSeed();
    const { setup, room } = startRoomMatch(accounts, seed, Date.now(), clockScaleOf(this.env));
    this.ctx.storage.transactionSync(() => {
      forgetMatch(sql);
      sql.exec("DROP TABLE IF EXISTS away_players");
      saveNewMatch(sql, seed, setup, { game: room.state, players: room.players });
    });
    this.memory = this.withCurrentAwaySeats({ room, actionCount: 0 });
    sendViews(this.ctx, this.memory.room, firstViewsOf(this.memory.room, Date.now()));
    await this.moveAlarmToNextDeadline();
    return setup.seats;
  };

  readonly forget = (): void => {
    this.memory = null;
  };

  loadSaved(): void {
    this.memory = this.withCurrentAwaySeats(memoryFromStorage(this.ctx.storage.sql));
  }

  players(): ReadonlyArray<AccountId> | null {
    return this.memory?.room.players.map(({ account }) => account) ?? null;
  }

  answer(connection: WebSocket, raw: string, receivedAt: number): ServerMessage | null {
    this.makeEveryDueTimeOut(receivedAt);
    if (this.memory === null) {
      return null;
    }
    const { account, token } = attachmentOf(connection);
    const outcome = handleRoomMessage(
      withEarlierResultOf(this.ctx.storage.sql, this.memory.room, raw, account),
      raw,
      (sent: SessionToken) => (sent === token ? account : null),
      receivedAt,
    );
    this.keep(outcome);
    sendMessage(connection, outcome.reply);
    sendViews(this.ctx, outcome.room, outcome.views);
    return outcome.reply;
  }

  noticeAwaySeats(closing: WebSocket | null): ReadonlyArray<ViewDelivery> {
    if (this.memory === null) {
      return [];
    }
    const awaySeats = awaySeatsOf(this.memory.room.players, this.ctx.getWebSockets(), closing);
    const { room, views } = noticeAwaySeats(this.memory.room, awaySeats, Date.now());
    this.memory = { ...this.memory, room };
    sendViews(this.ctx, room, views);
    return views;
  }

  sendViewsOnConnect(connection: WebSocket): void {
    const viewer = attachmentOf(connection).account;
    const player = this.memory?.room.players.find(({ account }) => account === viewer);
    if (player === undefined || !isOpen(connection)) {
      return;
    }
    if (this.noticeAwaySeats(null).length > 0 || this.memory === null) {
      return;
    }
    const { state, awaySeats } = this.memory.room;
    sendMessage(
      connection,
      viewMessageFor(state, player, Date.now(), sharedViewOf(state, awaySeats)),
    );
  }

  makeEveryDueTimeOut(now: number): void {
    while (this.makeSomeDueTimeOuts(now) === TIME_OUTS_PER_ALARM_RUN);
  }

  makeSomeDueTimeOuts(now: number): number {
    const room = this.memory?.room;
    const timeOuts = room === undefined ? [] : makeDueTimeOuts(room, now, TIME_OUTS_PER_ALARM_RUN);
    this.keepAndSend(timeOuts);
    return timeOuts.length;
  }

  makeBotActions(now: number): void {
    if (this.memory !== null) {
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
    const deadline = nextAlarmOf(room.state, now, whenOverdue);
    const botsActAt = this.bots.actAt(room, now);
    return deadline === null || botsActAt === null ? deadline : Math.min(deadline, botsActAt);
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

  private withCurrentAwaySeats(memory: RoomMemory): RoomMemory {
    const awaySeats = awaySeatsOf(memory.room.players, this.ctx.getWebSockets());
    return { ...memory, room: { ...memory.room, awaySeats } };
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
