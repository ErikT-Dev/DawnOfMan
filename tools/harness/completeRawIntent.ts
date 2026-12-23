import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { readJson } from "../../src/shared/readJson.ts";

export function completeRawIntent(raw: string, token: string | null): string {
  const message = readJson(raw);
  if (!message.ok || !isRecord(message.value)) {
    return raw;
  }
  return JSON.stringify({
    protocolVersion: PROTOCOL_VERSION,
    ...(token === null ? {} : { token }),
    ...message.value,
  });
}
