import * as v from "valibot";
import { CLIENT_MESSAGE_SCHEMA } from "./CLIENT_MESSAGE_SCHEMA";
import { CLIENT_MESSAGE_TYPES } from "./CLIENT_MESSAGE_TYPES";
import type { ClientMessage } from "./ClientMessage";
import { PROTOCOL_VERSION } from "./PROTOCOL_VERSION";
import { readJson } from "./readJson";
import type { Result } from "./Result";

type ClientMessageRejection = "malformed_message" | "unknown_action" | "wrong_protocol_version";

const MESSAGE_HEAD_SCHEMA = v.object({
  type: v.string(),
  protocolVersion: v.optional(v.unknown()),
});

const KNOWN_TYPE_SCHEMA = v.picklist(CLIENT_MESSAGE_TYPES);

export function parseClientMessage(raw: string): Result<ClientMessage, ClientMessageRejection> {
  const json = readJson(raw);
  if (!json.ok) {
    return { ok: false, error: "malformed_message" };
  }
  const head = v.safeParse(MESSAGE_HEAD_SCHEMA, json.value);
  if (!head.success) {
    return { ok: false, error: "malformed_message" };
  }
  const { protocolVersion, type } = head.output;
  if (protocolVersion !== undefined && protocolVersion !== PROTOCOL_VERSION) {
    return { ok: false, error: "wrong_protocol_version" };
  }
  if (!v.is(KNOWN_TYPE_SCHEMA, type)) {
    return { ok: false, error: "unknown_action" };
  }
  const message = v.safeParse(CLIENT_MESSAGE_SCHEMA, json.value);
  return message.success
    ? { ok: true, value: message.output }
    : { ok: false, error: "malformed_message" };
}
