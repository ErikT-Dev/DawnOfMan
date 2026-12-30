import { DurableObject } from "cloudflare:workers";
import { LOGGED_OUT_CODE } from "../shared/LOGGED_OUT_CODE";
import type { ReasonCode } from "../shared/ReasonCode";
import type { SessionToken } from "../shared/SessionToken";
import { acceptConnection } from "./acceptConnection";
import type { AccountId } from "../shared/AccountId";
import { attachmentOf } from "./attachmentOf";
import { closeAfterTooManyRejections } from "./closeAfterTooManyRejections";
import type { CloseVoteIntent } from "./CloseVoteIntent";
import { closeOutdatedRoom } from "./closeOutdatedRoom";
import { closeWaitingRoom } from "./closeWaitingRoom";
import { connectedAccountsOf } from "./connectedAccountsOf";
import { connectionAttachmentFrom } from "./connectionAttachmentFrom";
import type { DayActions } from "./DayActions";
import { exportedReplayOf } from "./exportedReplayOf";
import { handleWaitingRoomMessage } from "./handleWaitingRoomMessage";
import { isOpen } from "./isOpen";
import { isSaveOutdated } from "./isSaveOutdated";
import { LiveMatch } from "./LiveMatch";
import type { MatchStage } from "./MatchStage";
import { migrateSavedMatch } from "./migrateSavedMatch";
import { readSavedSchemaVersion } from "./readSavedSchemaVersion";
import { NO_DAY_ACTIONS } from "./NO_DAY_ACTIONS";
import { ROOM_CLOSED_CODE } from "./ROOM_CLOSED_CODE";
import type { RoomEvent } from "./RoomEvent";
import { RoomRowFollower } from "./RoomRowFollower";
import type { RoomRequest } from "./RoomRequest";
import { roomRequestIn } from "./roomRequestIn";
import { RoomRequests } from "./RoomRequests";
import type { RoomSeat } from "./RoomSeat";
import { sendMessage } from "./sendMessage";

const CATCH_UP_PAUSE_MS = 5000;

export class Room extends DurableObject<Env> {
  private readonly match: LiveMatch;
  private readonly isClosed: boolean;
  private readonly follower: RoomRowFollower;
  private readonly requests: RoomRequests;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.match = new LiveMatch(ctx, env);
    this.follower = new RoomRowFollower(ctx, env, this.match);
    this.requests = new RoomRequests(ctx, env, this.follower);
    ctx.storage.transactionSync(() => {
      migrateSavedMatch(ctx.storage.sql);
    });
    this.isClosed = isSaveOutdated(ctx.storage.sql);
    if (this.isClosed) {
      void ctx.blockConcurrencyWhile(async () => this.followRow());
    } else if (readSavedSchemaVersion(ctx.storage.sql) !== null) {
      this.match.loadSaved();
      void ctx.blockConcurrencyWhile(async () => this.setAlarmOnWaking());
    }
  }

  async startMatch(
    accounts: ReadonlyArray<AccountId>,
    dayActions: DayActions = NO_DAY_ACTIONS,
  ): Promise<ReadonlyArray<RoomSeat>> {
    return this.match.start(accounts, dayActions);
  }

  async refresh(): Promise<void> {
    this.match.catchUp(Date.now());
    await this.followRow();
    await this.goOn(this.match.stage());
  }

  async deleteIfExpired(): Promise<void> {
    await this.followRow({ isExpiryDue: true });
  }

  async closeForMaintenance(roomId: string): Promise<void> {
    this.match.catchUp(Date.now());
    if (this.match.stage() !== "running") {
      await closeWaitingRoom(this.env.DB, roomId);
      await this.followRow();
    }
    this.match.close(Date.now());
    await this.followRow();
  }

  async takeCloseVote(account: AccountId, intent: CloseVoteIntent): Promise<ReasonCode | null> {
    const now = Date.now();
    const stageBefore = this.match.stage();
    this.match.catchUp(now);
    const refusal = this.match.takeCloseVote(account, intent, now);
    await this.goOn(stageBefore);
    if (refusal === null && this.match.stage() === "running") {
      await this.followRow();
    }
    return refusal;
  }

  async leaveMatch(accounts: ReadonlyArray<AccountId>): Promise<ReasonCode | null> {
    const isBetweenMatches = ["none", "over"].includes(this.match.stage());
    if (isBetweenMatches) {
      await this.followRow();
    }
    if (this.follower.deletedPlayers.mayStillPlay()) {
      await this.followRow();
    }
    const now = Date.now();
    this.match.catchUp(now);
    if (this.match.stage() === "none" || this.follower.deletedPlayers.mayStillPlay()) {
      return "not_saved";
    }
    if (this.match.stage() !== "over") {
      this.match.leave(accounts, now);
    }
    await this.followRow();
    await this.goOn(this.match.stage());
    return null;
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
    this.match.catchUp(Date.now());
    const { client, server } = acceptConnection(this.ctx, attachment);
    if (this.isClosed) {
      server.close(ROOM_CLOSED_CODE, "room_closed");
    }
    const isPlaying = this.match.stillIn().includes(attachment.account);
    if (this.match.stage() !== "over" && isPlaying) {
      this.match.sendViewsOnConnect(server);
      await this.followRow({ newcomer: server });
    } else {
      await this.followRow({ newcomer: server });
      this.match.sendViewsOnConnect(server);
    }
    await this.goOn(this.match.stage());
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
      this.match.catchUp(now);
    } else {
      this.match.catchUpSome(now);
    }
    if (this.match.endOverdueCloseVote(now) || this.follower.hasLeaversToNote()) {
      await this.followRow();
    }
    this.match.makeBotActions(now);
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
    const request = roomRequestIn(raw, attachmentOf(connection).token);
    if (request !== null) {
      await this.answerRequest(connection, request);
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

  private async answerRequest(connection: WebSocket, request: RoomRequest): Promise<void> {
    const replies = await this.requests.answer(connection, request, Date.now());
    for (const reply of replies) {
      sendMessage(connection, reply);
    }
    if (replies.some((reply) => "reason" in reply)) {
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
    if (isSaveOutdated(this.ctx.storage.sql) && !(await closeOutdatedRoom(this.ctx, this.env))) {
      return;
    }
    await this.follower.follow(event);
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
    if (["none", "closed"].includes(this.match.stage())) {
      await this.followRow({ closing: connection });
    } else {
      this.match.noticeAwaySeats(connection);
      await this.goOn(this.match.stage());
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
    if (this.match.stage() === "running") {
      await this.match.moveAlarmToNextDeadline();
    }
    await this.followRow();
  }

  private async setAlarmOnWaking(): Promise<void> {
    if (this.match.stage() === "running") {
      await this.match.moveAlarmToNextDeadline();
    } else if ((await this.ctx.storage.getAlarm()) === null) {
      await this.ctx.storage.setAlarm(Date.now());
    }
  }
}
