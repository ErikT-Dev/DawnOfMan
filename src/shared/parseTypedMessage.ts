import * as v from "valibot";
import { PROTOCOL_VERSION } from "./PROTOCOL_VERSION";
import { readJson } from "./readJson";
import type { Result } from "./Result";

type MessageRejection = "malformed_message" | "unknown_action" | "wrong_protocol_version";

type MessageGrammar<T> = {
  readonly types: ReadonlyArray<string>;
  readonly schema: v.GenericSchema<unknown, T>;
};

const MESSAGE_HEAD_SCHEMA = v.object({
  type: v.string(),
  protocolVersion: v.optional(v.unknown()),
});

export function parseTypedMessage<T>(
  raw: string,
  grammar: MessageGrammar<T>,
): Result<T, MessageRejection> {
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
  if (!grammar.types.includes(type)) {
    return { ok: false, error: "unknown_action" };
  }
  const message = v.safeParse(grammar.schema, json.value);
  return message.success
    ? { ok: true, value: message.output }
    : { ok: false, error: "malformed_message" };
}
