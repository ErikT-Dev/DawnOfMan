import { findAccount } from "./findAccount";
import { findRoom } from "./findRoom";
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
  const token = tokenFromSocketProtocols(request);
  const account = token === null ? null : await findAccount(env.DB, { token });
  if (token === null || account === null) {
    return refused(401, "invalid_token");
  }
  const room = await findRoom(env.DB, { code });
  if (room === null) {
    return notFound();
  }
  const opened = await env.ROOMS.getByName(room.id).fetch(roomConnectionRequest(account.id, token));
  return new Response(null, {
    status: opened.status,
    webSocket: opened.webSocket,
    headers: { "Sec-WebSocket-Protocol": ROOM_SOCKET_PROTOCOL },
  });
}
