import { DurableObject } from "cloudflare:workers";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import type { RematchMessage } from "../shared/RematchMessage";
import type { SessionToken } from "../shared/SessionToken";
import { acceptConnection } from "./acceptConnection";
import type { AccountId } from "./AccountId";
import { attachmentOf } from "./attachmentOf";
import { closeAfterTooManyRejections } from "./closeAfterTooManyRejections";
import { closeOutdatedRoom } from "./closeOutdatedRoom";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { connectionAttachmentFrom } from "./connectionAttachmentFrom";
import { exportedReplayOf } from "./exportedReplayOf";
import { handleWaitingRoomMessage } from "./handleWaitingRoomMessage";
import { isOpen } from "./isOpen";
import { LiveMatch } from "./LiveMatch";
import type { MatchStage } from "./MatchStage";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import { rematchMessageIn } from "./rematchMessageIn";
import { ROOM_CLOSED_CODE } from "./ROOM_CLOSED_CODE";
import type { RoomEvent } from "./RoomEvent";
import { RoomRowFollower } from "./RoomRowFollower";
import type { RoomSeat } from "./RoomSeat";
import { SAVE_SCHEMA_VERSION } from "./SAVE_SCHEMA_VERSION";
import { sendMessage } from "./sendMessage";

const CATCH_UP_PAUSE_MS = 5000;

export class Room extends DurableObject<Env> {
  private readonly match: LiveMatch;
  private readonly isClosed: boolean;
  private readonly follower: RoomRowFollower;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.match = new LiveMatch(ctx, env);
    this.follower = new RoomRowFollower(ctx, env, this.match);
    const savedVersion = readSavedSchemaVersion(ctx.storage.sql);
    this.isClosed = savedVersion !== null && savedVersion !== SAVE_SCHEMA_VERSION;
    if (this.isClosed) {
      void ctx.blockConcurrencyWhile(async () => closeOutdatedRoom(ctx, env));
    } else if (savedVersion !== null) {
      this.match.loadSaved();
      void ctx.blockConcurrencyWhile(async () => this.setAlarmOnWaking());
    }
  }

  async startMatch(accounts: ReadonlyArray<AccountId>): Promise<ReadonlyArray<RoomSeat>> {
    return this.match.start(accounts);
  }

  async refresh(): Promise<void> {
    await this.followRow();
  }

  replay(): string | null {
    return exportedReplayOf(this.ctx.storage.sql);
  }

  restart(): void {
    this.ctx.abort("restarted by the people who run the site");
  }

  connectedAccounts(): ReadonlyArray<AccountId> {
    const connected = connectedAccountsOf(this.ctx.getWebSockets());
    return (this.match.players() ?? connected).filter((account) => connected.includes(account));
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
    this.match.makeEveryDueTimeOut(Date.now());
    const { client, server } = acceptConnection(this.ctx, attachment);
    if (this.isClosed) {
      server.close(ROOM_CLOSED_CODE, "room_closed");
    }
    if (this.match.stage() === "over") {
      await this.followRow({ newcomer: server });
      this.match.sendViewsOnConnect(server);
    } else {
      this.match.sendViewsOnConnect(server);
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
    if (this.match.stage() !== "running") {
      await this.followRow();
      return;
    }
    const now = Date.now();
    if (this.connectedAccounts().length > 0) {
      this.match.makeEveryDueTimeOut(now);
    } else {
      this.match.makeSomeDueTimeOuts(now);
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
    const rematch = rematchMessageIn(raw, attachmentOf(connection).token);
    if (rematch !== null) {
      await this.answerRematch(connection, rematch);
      return;
    }
    const receivedAt = Date.now();
    const stageBefore = this.match.stage();
    const reply = this.match.answer(connection, raw, receivedAt);
    if (reply === null) {
      await this.answerBeforeMatch(connection, raw);
      return;
    }
    if (reply.type === "rejected") {
      await this.countRejection(connection, receivedAt);
    }
    await this.goOn(stageBefore);
    if (reply.type === "view") {
      await this.followRow({ newcomer: connection });
    }
  }

  private async answerRematch(connection: WebSocket, message: RematchMessage): Promise<void> {
    const reply = await this.follower.takeRematch(attachmentOf(connection).account, message);
    if (reply === null) {
      return;
    }
    sendMessage(connection, reply);
    if (reply.type === "rejected") {
      await this.countRejection(connection, Date.now());
    }
  }

  private async goOn(stageBefore: MatchStage, whenOverdue = 0): Promise<void> {
    if (this.match.stage() === "running") {
      await this.match.moveAlarmToNextDeadline(whenOverdue);
    } else if (stageBefore === "running") {
      await this.followRow();
    }
  }

  private async followRow(event: RoomEvent = {}): Promise<void> {
    if (!this.isClosed) {
      await this.follower.follow(event);
    }
  }

  private async answerBeforeMatch(connection: WebSocket, raw: string): Promise<void> {
    const answer = handleWaitingRoomMessage(raw, attachmentOf(connection).token);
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
    if (this.match.stage() === "none") {
      await this.followRow({ closing: connection });
    } else {
      this.match.noticeAwaySeats(connection);
    }
  }

  private async closeConnections(
    account: AccountId,
    isEnding: (connection: WebSocket) => boolean,
  ): Promise<void> {
    for (const connection of this.ctx.getWebSockets(account).filter(isEnding)) {
      connection.close(LOGGED_OUT_CODE, "logged_out");
    }
    this.match.noticeAwaySeats(null);
    if (this.match.stage() !== "running") {
      await this.followRow();
    }
  }

  private async setAlarmOnWaking(): Promise<void> {
    if (this.match.stage() === "running") {
      await this.match.moveAlarmToNextDeadline();
    } else if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(Date.now());
    }
  }
}
