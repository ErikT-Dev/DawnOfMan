import { findLogin } from "./findLogin";
import { findRoom } from "./findRoom";
import { finishStart } from "./finishStart";
import { mayUseDuringMaintenance } from "./mayUseDuringMaintenance";
import { notFound } from "./notFound";
import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import { roomConnectionRequest } from "./roomConnectionRequest";
import { tokenFromSocketProtocols } from "./tokenFromSocketProtocols";

function refused(status: number, text: string): Response {
  return new Response(text, { status });
}

export async function connectToRoom(request: Request, env: Env, code: string): Promise<Response> {
  if (request.headers.get("Upgrade") !== "websocket") {
    return refused(426, "Expected a WebSocket");
  }
  const login = await findLogin(env.DB, tokenFromSocketProtocols(request), Date.now());
  if (!login.ok) {
    return refused(401, login.error);
  }
  const { account, token } = login.value;
  const room = await findRoom(env.DB, { code });
  if (room === null) {
    return notFound();
  }
  await finishStart(env, room);
  const hasMaintenancePass = await mayUseDuringMaintenance(request, env);
  const opened = await env.ROOMS.getByName(room.id).fetch(
    roomConnectionRequest(account.id, token, hasMaintenancePass),
  );
  return new Response(null, {
    status: opened.status,
    webSocket: opened.webSocket,
    headers: { "Sec-WebSocket-Protocol": ROOM_SOCKET_PROTOCOL },
  });
}
