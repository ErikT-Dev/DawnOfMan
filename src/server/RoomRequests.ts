import type { ServerMessage } from "../shared/ServerMessage";
import { attachmentOf } from "./attachmentOf";
import type { ConnectionAttachment } from "./ConnectionAttachment";
import { isUnderMaintenance } from "./isUnderMaintenance";
import { rejectedMessage } from "./rejectedMessage";
import type { RoomRequest } from "./RoomRequest";
import type { RoomRowFollower } from "./RoomRowFollower";
import { takeChatRequest } from "./takeChatRequest";
import { UpdateQueue } from "./UpdateQueue";

const PAUSE_MS = 2000;

type LastAcceptedAt = "mutedAt" | "rematchAskedAt";

function lastAcceptedOf(type: RoomRequest["type"]): LastAcceptedAt | null {
  switch (type) {
    case "mute":
    case "unmute":
      return "mutedAt";
    case "ask_rematch":
      return "rematchAskedAt";
    case "send_chat":
    case "answer_rematch":
      return null;
  }
}

export class RoomRequests {
  private readonly queue = new UpdateQueue();

  constructor(
    private readonly ctx: DurableObjectState,
    private readonly env: Env,
    private readonly follower: Pick<RoomRowFollower, "takeRematch">,
  ) {}

  async answer(
    connection: WebSocket,
    request: RoomRequest,
    receivedAt: number,
  ): Promise<ReadonlyArray<ServerMessage>> {
    let replies: ReadonlyArray<ServerMessage> = [rejectedMessage(request.actionId, "not_saved")];
    await this.queue.afterEarlier(async () => {
      try {
        replies = await this.takeAfterPause(connection, request, receivedAt);
      } catch (error) {
        console.error("A room could not take a request.", error);
      }
    });
    return replies;
  }

  private async takeAfterPause(
    connection: WebSocket,
    request: RoomRequest,
    receivedAt: number,
  ): Promise<ReadonlyArray<ServerMessage>> {
    const attachment = attachmentOf(connection);
    if (!attachment.hasMaintenancePass && (await isUnderMaintenance(this.env.DB))) {
      return [rejectedMessage(request.actionId, "maintenance")];
    }
    const lastAccepted = lastAcceptedOf(request.type);
    if (lastAccepted !== null && receivedAt - (attachment[lastAccepted] ?? 0) < PAUSE_MS) {
      return [rejectedMessage(request.actionId, "too_fast")];
    }
    const replies = await this.take(attachment, request, receivedAt);
    if (lastAccepted !== null && replies.some(({ type }) => type === "accepted")) {
      const noted: ConnectionAttachment = {
        ...attachmentOf(connection),
        [lastAccepted]: receivedAt,
      };
      connection.serializeAttachment(noted);
    }
    return replies;
  }

  private async take(
    { account }: ConnectionAttachment,
    request: RoomRequest,
    receivedAt: number,
  ): Promise<ReadonlyArray<ServerMessage>> {
    if (request.type === "ask_rematch" || request.type === "answer_rematch") {
      return this.follower.takeRematch(account, request);
    }
    const chat = {
      sql: this.ctx.storage.sql,
      db: this.env.DB,
      connections: () => this.ctx.getWebSockets(),
    };
    return takeChatRequest(chat, account, request, receivedAt);
  }
}
