import { CLIENT_MESSAGE_SCHEMA } from "./CLIENT_MESSAGE_SCHEMA";
import { CLIENT_MESSAGE_TYPES } from "./CLIENT_MESSAGE_TYPES";
import type { ClientMessage } from "./ClientMessage";
import { parseTypedMessage } from "./parseTypedMessage";
import type { Result } from "./Result";

type ClientMessageRejection = "malformed_message" | "unknown_action" | "wrong_protocol_version";

export function parseClientMessage(raw: string): Result<ClientMessage, ClientMessageRejection> {
  return parseTypedMessage(raw, { types: CLIENT_MESSAGE_TYPES, schema: CLIENT_MESSAGE_SCHEMA });
}
