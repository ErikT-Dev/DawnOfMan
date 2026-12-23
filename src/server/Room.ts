import { DurableObject } from "cloudflare:workers";
import type { ActionId } from "../shared/ActionId";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import { parseClientMessage } from "../shared/parseClientMessage";
import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "./AccountId";
import { clockViewOf } from "../rules/clockViewOf";
import { sharedViewOf } from "../rules/sharedViewOf";
import type { Seat } from "../shared/Seat";
import { attachmentOf } from "./attachmentOf";
import { clockScaleOf } from "./clockScaleOf";
import type { ConnectionAttachment } from "./ConnectionAttachment";
import { connectionAttachmentFrom } from "./connectionAttachmentFrom";
import { findLoggedAction } from "./findLoggedAction";
import { freeClosedRoom } from "./freeClosedRoom";
import { handleRoomMessage } from "./handleRoomMessage";
import { isOpen } from "./isOpen";
import { makeDueTimeOuts } from "./makeDueTimeOuts";
import { noticeAwaySeats } from "./noticeAwaySeats";
import { readMatchReplay } from "./readMatchReplay";
import { readMatchRow } from "./readMatchRow";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import { rejectedMessage } from "./rejectedMessage";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMemory } from "./RoomMemory";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import type { RoomPlayer } from "./RoomPlayer";
import type { RoomSeat } from "./RoomSeat";
import type { ViewDelivery } from "./ViewDelivery";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";
import { saveAcceptedAction } from "./saveAcceptedAction";
import { saveNewMatch } from "./saveNewMatch";
import { sendMessage } from "./sendMessage";
import { startRoomMatch } from "./startRoomMatch";
import { TIME_OUTS_PER_ALARM_RUN } from "./TIME_OUTS_PER_ALARM_RUN";
import { viewMessageFor } from "./viewMessageFor";

const ROOM_CLOSED_CODE = 4000;
const CATCH_UP_PAUSE_MS = 5000;

function memoryFromStorage(sql: SqlStorage): RoomMemory {
  const { state, actionCount } = readMatchRow(sql);
  return {
    room: {
      state: state.game,
      players: state.players,
      actionLog: [],
      rejectedActions: [],
      awaySeats: [],
    },
    actionCount,
  };
}

function newSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
}

export class Room extends DurableObject<Env> {
  private memory: RoomMemory | null;
  private readonly isClosed: boolean;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    const savedVersion = readSavedSchemaVersion(ctx.storage.sql);
    this.memory =
      savedVersion === SAVE_SCHEMA_VERSION
        ? this.withCurrentAwaySeats(memoryFromStorage(ctx.storage.sql))
        : null;
    this.isClosed = savedVersion !== null && savedVersion !== SAVE_SCHEMA_VERSION;
    if (this.isClosed) {
      void ctx.blockConcurrencyWhile(async () => this.closeOutdatedRoom());
    } else if (this.memory !== null) {
      void ctx.blockConcurrencyWhile(async () => this.moveAlarmToNextDeadline());
    }
  }

  async startMatch(accounts: ReadonlyArray<AccountId>): Promise<ReadonlyArray<RoomSeat>> {
    if (this.memory !== null) {
      return this.memory.room.players.map(({ seat, account }) => ({ seat, account }));
    }
    const seed = newSeed();
    const { setup, room } = startRoomMatch(accounts, seed, Date.now(), clockScaleOf(this.env));
    this.ctx.storage.transactionSync(() => {
      saveNewMatch(this.ctx.storage.sql, seed, setup, { game: room.state, players: room.players });
    });
    this.memory = this.withCurrentAwaySeats({ room, actionCount: 0 });
    await this.moveAlarmToNextDeadline();
    return setup.seats;
  }

  replay(): string | null {
    const replay = readMatchReplay(this.ctx.storage.sql);
    return replay === null ? null : JSON.stringify(replay);
  }

  restart(): void {
    this.ctx.abort("restarted by the people who run the site");
  }

  connectedAccounts(): ReadonlyArray<AccountId> {
    const players = this.memory?.room.players ?? [];
    return players
      .map(({ account }) => account)
      .filter((account) => this.ctx.getWebSockets(account).some(isOpen));
  }

  endLogin(account: AccountId, token: SessionToken): void {
    this.closeConnections(account, (connection) => attachmentOf(connection).token === token);
  }

  endEveryLogin(account: AccountId): void {
    this.closeConnections(account, () => true);
  }

  override fetch(request: Request): Response {
    const attachment = connectionAttachmentFrom(request);
    if (request.headers.get("Upgrade") !== "websocket" || attachment === null) {
      return new Response("Expected a room connection", { status: 400 });
    }
    this.makeEveryDueTimeOut(Date.now());
    const { 0: client, 1: server } = new WebSocketPair();
    this.ctx.acceptWebSocket(server, [attachment.account]);
    server.serializeAttachment(attachment);
    if (this.isClosed) {
      server.close(ROOM_CLOSED_CODE, "room_closed");
    }
    const player = this.memory?.room.players.find(({ account }) => account === attachment.account);
    if (player !== undefined) {
      this.sendViewsOnConnect(server, player);
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  override webSocketClose(connection: WebSocket): void {
    this.noticeAwaySeats(connection);
  }

  override webSocketError(connection: WebSocket): void {
    this.noticeAwaySeats(connection);
  }

  override async alarm(): Promise<void> {
    if (this.memory === null) {
      return;
    }
    const now = Date.now();
    if (this.connectedAccounts().length > 0) {
      this.makeEveryDueTimeOut(now);
    } else {
      this.makeSomeDueTimeOuts(now);
    }
    await this.moveAlarmToNextDeadline(now + CATCH_UP_PAUSE_MS);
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
      sendMessage(connection, rejectedMessage(null, "not_in_room"));
      return;
    }
    const receivedAt = Date.now();
    this.makeEveryDueTimeOut(receivedAt);
    const room = this.withEarlierResultOf(this.memory.room, raw, attachment);
    const outcome = handleRoomMessage(
      room,
      raw,
      (token: SessionToken) => (token === attachment.token ? attachment.account : null),
      receivedAt,
    );
    this.keep(outcome);
    sendMessage(connection, outcome.reply);
    this.sendViews(outcome.room, outcome.views);
    await this.moveAlarmToNextDeadline();
  }

  private closeConnections(account: AccountId, isEnding: (connection: WebSocket) => boolean): void {
    for (const connection of this.ctx.getWebSockets(account).filter(isEnding)) {
      connection.close(LOGGED_OUT_CODE, "logged_out");
    }
    this.noticeAwaySeats(null);
  }

  private awaySeatsOf(
    players: ReadonlyArray<RoomPlayer>,
    closing: WebSocket | null,
  ): ReadonlyArray<Seat> {
    return players
      .filter(({ account }) =>
        this.ctx
          .getWebSockets(account)
          .every((connection) => connection === closing || !isOpen(connection)),
      )
      .map(({ seat }) => seat);
  }

  private withCurrentAwaySeats(memory: RoomMemory): RoomMemory {
    const awaySeats = this.awaySeatsOf(memory.room.players, null);
    return { ...memory, room: { ...memory.room, awaySeats } };
  }

  private noticeAwaySeats(closing: WebSocket | null): ReadonlyArray<ViewDelivery> {
    if (this.memory === null) {
      return [];
    }
    const awaySeats = this.awaySeatsOf(this.memory.room.players, closing);
    const { room, views } = noticeAwaySeats(this.memory.room, awaySeats, Date.now());
    this.memory = { ...this.memory, room };
    this.sendViews(room, views);
    return views;
  }

  private sendViewsOnConnect(connection: WebSocket, player: RoomPlayer): void {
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
      this.sendViews(timeOut.room, timeOut.views);
    }
    return timeOuts.length;
  }

  private async moveAlarmToNextDeadline(whenOverdue = 0): Promise<void> {
    const clock = this.memory === null ? null : clockViewOf(this.memory.room.state);
    const isOverdue = clock !== null && clock.deadline <= Date.now();
    const deadline = isOverdue ? Math.max(clock.deadline, whenOverdue) : (clock?.deadline ?? null);
    const alarm = await this.ctx.storage.getAlarm();
    if (alarm === deadline) {
      return;
    }
    if (deadline === null) {
      await this.ctx.storage.deleteAlarm();
      return;
    }
    await this.ctx.storage.setAlarm(deadline);
  }

  private sendViews(room: RoomMatch, views: ReadonlyArray<ViewDelivery>): void {
    for (const { seat, message: view } of views) {
      const account = room.players.find((player) => player.seat === seat)?.account;
      for (const viewer of account === undefined ? [] : this.ctx.getWebSockets(account)) {
        sendMessage(viewer, view);
      }
    }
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

  private withEarlierResultOf(
    room: RoomMatch,
    raw: string,
    attachment: ConnectionAttachment,
  ): RoomMatch {
    const parsed = parseClientMessage(raw);
    const actionId: ActionId | null =
      parsed.ok && "actionId" in parsed.value ? parsed.value.actionId : null;
    const player = room.players.find(({ account }) => account === attachment.account);
    if (actionId === null || player === undefined) {
      return room;
    }
    const isKnown = room.actionLog.some(
      ({ actionId: known, action }) => known === actionId && action.by === player.seat,
    );
    const earlier = isKnown ? null : findLoggedAction(this.ctx.storage.sql, player.seat, actionId);
    return earlier === null ? room : { ...room, actionLog: [...room.actionLog, earlier] };
  }

  private async closeOutdatedRoom(): Promise<void> {
    for (const connection of this.ctx.getWebSockets()) {
      connection.close(ROOM_CLOSED_CODE, "room_closed");
    }
    const roomId = this.ctx.id.name;
    if (roomId !== undefined) {
      await freeClosedRoom(this.env, roomId);
    }
  }
}
