import { CLIENT_MESSAGE_SCHEMA } from "./CLIENT_MESSAGE_SCHEMA";
import { CLIENT_MESSAGE_TYPES } from "./CLIENT_MESSAGE_TYPES";
import type { ClientMessage } from "./ClientMessage";
import { parseTypedMessage } from "./parseTypedMessage";
import type { MessageRejection } from "./MessageRejection";
import type { Result } from "./Result";

export function parseClientMessage(raw: string): Result<ClientMessage, MessageRejection> {
  return parseTypedMessage(raw, { types: CLIENT_MESSAGE_TYPES, schema: CLIENT_MESSAGE_SCHEMA });
}
