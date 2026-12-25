import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import { MAINTENANCE_PASS_HEADER } from "./MAINTENANCE_PASS_HEADER";
import { mayUseDuringMaintenance } from "./mayUseDuringMaintenance";
import { playersOnlineStub } from "./playersOnlineStub";

export async function connectToPlayersOnline(request: Request, env: Env): Promise<Response> {
  if (request.headers.get("Upgrade") !== "websocket") {
    return new Response("Expected a WebSocket", { status: 426 });
  }
  const marked = new Request(request);
  marked.headers.set(MAINTENANCE_PASS_HEADER, String(await mayUseDuringMaintenance(request, env)));
  const { status, webSocket } = await playersOnlineStub(env).fetch(marked);
  return new Response(null, {
    status,
    webSocket,
    headers: { "Sec-WebSocket-Protocol": ROOM_SOCKET_PROTOCOL },
  });
}
