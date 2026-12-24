import { closeOlderConnections } from "./closeOlderConnections";
import type { ConnectionAttachment } from "./ConnectionAttachment";

type ConnectionEnds = {
  readonly client: WebSocket;
  readonly server: WebSocket;
};

export function acceptConnection(
  ctx: DurableObjectState,
  attachment: ConnectionAttachment,
): ConnectionEnds {
  const { 0: client, 1: server } = new WebSocketPair();
  ctx.acceptWebSocket(server, [attachment.account]);
  server.serializeAttachment(attachment);
  closeOlderConnections(ctx.getWebSockets(attachment.account), server);
  return { client, server };
}
