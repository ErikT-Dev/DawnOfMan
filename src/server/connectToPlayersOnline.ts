import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import { playersOnlineStub } from "./playersOnlineStub";

export async function connectToPlayersOnline(request: Request, env: Env): Promise<Response> {
  if (request.headers.get("Upgrade") !== "websocket") {
    return new Response("Expected a WebSocket", { status: 426 });
  }
  const { status, webSocket } = await playersOnlineStub(env).fetch(request);
  return new Response(null, {
    status,
    webSocket,
    headers: { "Sec-WebSocket-Protocol": ROOM_SOCKET_PROTOCOL },
  });
}
