import * as v from "valibot";
import type { SessionToken } from "../shared/SessionToken";
import { ROOM_SOCKET_PROTOCOL } from "../shared/ROOM_SOCKET_PROTOCOL";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";

export function tokenFromSocketProtocols(request: Request): SessionToken | null {
  const protocols = (request.headers.get("Sec-WebSocket-Protocol") ?? "")
    .split(",")
    .map((protocol) => protocol.trim());
  const [named, token, ...rest] = protocols;
  if (named !== ROOM_SOCKET_PROTOCOL || rest.length > 0) {
    return null;
  }
  const parsed = v.safeParse(SESSION_TOKEN_SCHEMA, token);
  return parsed.success ? parsed.output : null;
}
