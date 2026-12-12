import * as v from "valibot";
import { readJson } from "./readJson";
import type { Result } from "./Result";
import { SERVER_MESSAGE_SCHEMA } from "./SERVER_MESSAGE_SCHEMA";
import type { ServerMessage } from "./ServerMessage";

export function parseServerMessage(raw: string): Result<ServerMessage, "malformed_message"> {
  const json = readJson(raw);
  if (!json.ok) {
    return { ok: false, error: "malformed_message" };
  }
  const message = v.safeParse(SERVER_MESSAGE_SCHEMA, json.value);
  return message.success
    ? { ok: true, value: message.output }
    : { ok: false, error: "malformed_message" };
}
