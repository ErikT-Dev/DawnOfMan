import { DurableObject } from "cloudflare:workers";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "./AccountId";
import { sharedViewOf } from "../rules/sharedViewOf";
import { acceptConnection } from "./acceptConnection";
import { attachmentOf } from "./attachmentOf";
import { awaySeatsOf } from "./awaySeatsOf";
import { clockScaleOf } from "./clockScaleOf";
import { closeAfterTooManyRejections } from "./closeAfterTooManyRejections";
import { closeOutdatedRoom } from "./closeOutdatedRoom";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { connectionAttachmentFrom } from "./connectionAttachmentFrom";
import { firstViewsOf } from "./firstViewsOf";
import { handleRoomMessage } from "./handleRoomMessage";
import { handleWaitingRoomMessage } from "./handleWaitingRoomMessage";
import { isOpen } from "./isOpen";
import { makeDueTimeOuts } from "./makeDueTimeOuts";
import type { MatchStage } from "./MatchStage";
import { matchStageOf } from "./matchStageOf";
import { memoryFromStorage } from "./memoryFromStorage";
import { newSeed } from "./newSeed";
import { nextAlarmOf } from "./nextAlarmOf";
import { noticeAwaySeats } from "./noticeAwaySeats";
import { readMatchReplay } from "./readMatchReplay";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import { ROOM_CLOSED_CODE } from "./ROOM_CLOSED_CODE";
import type { RoomEvent } from "./RoomEvent";
import type { RoomMemory } from "./RoomMemory";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import { RoomRowFollower } from "./RoomRowFollower";
import type { RoomSeat } from "./RoomSeat";
import type { ViewDelivery } from "./ViewDelivery";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";
import { saveAcceptedAction } from "./saveAcceptedAction";
import { saveNewMatch } from "./saveNewMatch";
import { sendMessage } from "./sendMessage";
import { sendViews } from "./sendViews";
import { setAlarmTo } from "./setAlarmTo";
import { startRoomMatch } from "./startRoomMatch";
import { TIME_OUTS_PER_ALARM_RUN } from "./TIME_OUTS_PER_ALARM_RUN";
import { viewMessageFor } from "./viewMessageFor";
import { withEarlierResultOf } from "./withEarlierResultOf";

const CATCH_UP_PAUSE_MS = 5000;

export class Room extends DurableObject<Env> {
  private memory: RoomMemory | null;
  private readonly isClosed: boolean;
  private readonly follower: RoomRowFollower;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.follower = new RoomRowFollower(ctx, env, {
      stage: () => this.stage(),
      start: async (accounts) => this.startMatch(accounts),
    });
    const savedVersion = readSavedSchemaVersion(ctx.storage.sql);
    this.memory =
      savedVersion === SAVE_SCHEMA_VERSION
        ? this.withCurrentAwaySeats(memoryFromStorage(ctx.storage.sql))
        : null;
    this.isClosed = savedVersion !== null && savedVersion !== SAVE_SCHEMA_VERSION;
    if (this.isClosed) {
      void ctx.blockConcurrencyWhile(async () => closeOutdatedRoom(ctx, env));
    } else if (this.memory !== null) {
      void ctx.blockConcurrencyWhile(async () => this.setAlarmOnWaking());
    }
  }

  async startMatch(accounts: ReadonlyArray<AccountId>): Promise<ReadonlyArray<RoomSeat>> {
    if (this.memory !== null) {
      return this.memory.room.players.map(({ seat, account }) => ({ seat, account }));
    }
    const seed = newSeed();
    const { setup, room } = startRoomMatch(accounts, seed, Date.now(), clockScaleOf(this.env));
    this.ctx.storage.transactionSync(() => {
      this.ctx.storage.sql.exec("DROP TABLE IF EXISTS away_players");
      saveNewMatch(this.ctx.storage.sql, seed, setup, { game: room.state, players: room.players });
    });
    this.memory = this.withCurrentAwaySeats({ room, actionCount: 0 });
    sendViews(this.ctx, this.memory.room, firstViewsOf(this.memory.room, Date.now()));
    await this.moveAlarmToNextDeadline();
    return setup.seats;
  }

  async refresh(): Promise<void> {
    await this.followRow();
  }

  replay(): string | null {
    const replay = readMatchReplay(this.ctx.storage.sql);
    return replay === null ? null : JSON.stringify(replay);
  }

  restart(): void {
    this.ctx.abort("restarted by the people who run the site");
  }

  connectedAccounts(): ReadonlyArray<AccountId> {
    const connected = connectedAccountsOf(this.ctx.getWebSockets());
    const players = this.memory?.room.players.map(({ account }) => account) ?? connected;
    return players.filter((account) => connected.includes(account));
  }

  async endLogin(account: AccountId, token: SessionToken): Promise<void> {
    await this.closeConnections(account, (connection) => attachmentOf(connection).token === token);
  }

  async endEveryLogin(account: AccountId): Promise<void> {
    await this.closeConnections(account, () => true);
  }

  override async fetch(request: Request): Promise<Response> {
    const attachment = connectionAttachmentFrom(request);
    if (request.headers.get("Upgrade") !== "websocket" || attachment === null) {
      return new Response("Expected a room connection", { status: 400 });
    }
    this.makeEveryDueTimeOut(Date.now());
    const { client, server } = acceptConnection(this.ctx, attachment);
    if (this.isClosed) {
      server.close(ROOM_CLOSED_CODE, "room_closed");
    }
    if (this.stage() === "over") {
      await this.followRow({ newcomer: server });
      this.sendViewsOnConnect(server, attachment.account);
    } else {
      this.sendViewsOnConnect(server, attachment.account);
      await this.followRow({ newcomer: server });
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  override async webSocketClose(connection: WebSocket): Promise<void> {
    await this.noticeClosing(connection);
  }

  override async webSocketError(connection: WebSocket): Promise<void> {
    await this.noticeClosing(connection);
  }

  override async alarm(): Promise<void> {
    if (this.stage() !== "running") {
      await this.followRow();
      return;
    }
    const now = Date.now();
    if (this.connectedAccounts().length > 0) {
      this.makeEveryDueTimeOut(now);
    } else {
      this.makeSomeDueTimeOuts(now);
    }
    await this.goOn("running", now + CATCH_UP_PAUSE_MS);
  }

  override async webSocketMessage(
    connection: WebSocket,
    message: string | ArrayBuffer,
  ): Promise<void> {
    if (!isOpen(connection)) {
      return;
    }
    const raw = typeof message === "string" ? message : "";
    const attachment = attachmentOf(connection);
    if (this.memory === null) {
      await this.answerBeforeMatch(connection, handleWaitingRoomMessage(raw, attachment.token));
      return;
    }
    const stageBefore = this.stage();
    const receivedAt = Date.now();
    this.makeEveryDueTimeOut(receivedAt);
    const room = withEarlierResultOf(
      this.ctx.storage.sql,
      this.memory.room,
      raw,
      attachment.account,
    );
    const outcome = handleRoomMessage(
      room,
      raw,
      (token: SessionToken) => (token === attachment.token ? attachment.account : null),
      receivedAt,
    );
    this.keep(outcome);
    sendMessage(connection, outcome.reply);
    sendViews(this.ctx, outcome.room, outcome.views);
    if (outcome.reply.type === "rejected") {
      await this.countRejection(connection, receivedAt);
    }
    await this.goOn(stageBefore);
    if (outcome.reply.type === "view") {
      await this.followRow({ newcomer: connection });
    }
  }

  private stage(): MatchStage {
    return matchStageOf(this.memory);
  }

  private async goOn(stageBefore: MatchStage, whenOverdue = 0): Promise<void> {
    if (this.stage() === "running") {
      await this.moveAlarmToNextDeadline(whenOverdue);
    } else if (stageBefore === "running") {
      await this.followRow();
    }
  }

  private async followRow(event: RoomEvent = {}): Promise<void> {
    if (!this.isClosed) {
      await this.follower.follow(event);
    }
  }

  private async answerBeforeMatch(
    connection: WebSocket,
    answer: ReturnType<typeof handleWaitingRoomMessage>,
  ): Promise<void> {
    if (answer === "resync") {
      await this.followRow({ newcomer: connection });
    } else {
      sendMessage(connection, answer);
      await this.countRejection(connection, Date.now());
    }
  }

  private async countRejection(connection: WebSocket, rejectedAt: number): Promise<void> {
    if (closeAfterTooManyRejections(connection, rejectedAt)) {
      await this.noticeClosing(connection);
    }
  }

  private async noticeClosing(connection: WebSocket): Promise<void> {
    if (this.memory === null) {
      await this.followRow({ closing: connection });
    } else {
      this.noticeAwaySeats(connection);
    }
  }

  private async closeConnections(
    account: AccountId,
    isEnding: (connection: WebSocket) => boolean,
  ): Promise<void> {
    for (const connection of this.ctx.getWebSockets(account).filter(isEnding)) {
      connection.close(LOGGED_OUT_CODE, "logged_out");
    }
    this.noticeAwaySeats(null);
    if (this.stage() !== "running") {
      await this.followRow();
    }
  }

  private withCurrentAwaySeats(memory: RoomMemory): RoomMemory {
    const awaySeats = awaySeatsOf(memory.room.players, this.ctx.getWebSockets());
    return { ...memory, room: { ...memory.room, awaySeats } };
  }

  private noticeAwaySeats(closing: WebSocket | null): ReadonlyArray<ViewDelivery> {
    if (this.memory === null) {
      return [];
    }
    const awaySeats = awaySeatsOf(this.memory.room.players, this.ctx.getWebSockets(), closing);
    const { room, views } = noticeAwaySeats(this.memory.room, awaySeats, Date.now());
    this.memory = { ...this.memory, room };
    sendViews(this.ctx, room, views);
    return views;
  }

  private sendViewsOnConnect(connection: WebSocket, viewer: AccountId): void {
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

  private makeEveryDueTimeOut(now: number): void {
    while (this.makeSomeDueTimeOuts(now) === TIME_OUTS_PER_ALARM_RUN);
  }

  private makeSomeDueTimeOuts(now: number): number {
    const room = this.memory?.room;
    const timeOuts = room === undefined ? [] : makeDueTimeOuts(room, now, TIME_OUTS_PER_ALARM_RUN);
    for (const timeOut of timeOuts) {
      this.keep(timeOut);
      sendViews(this.ctx, timeOut.room, timeOut.views);
    }
    return timeOuts.length;
  }

  private async setAlarmOnWaking(): Promise<void> {
    if (this.stage() === "running") {
      await this.moveAlarmToNextDeadline();
    } else if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(Date.now());
    }
  }

  private async moveAlarmToNextDeadline(whenOverdue = 0): Promise<void> {
    const state = this.memory?.room.state;
    const deadline = state === undefined ? null : nextAlarmOf(state, Date.now(), whenOverdue);
    await setAlarmTo(this.ctx.storage, deadline);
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
