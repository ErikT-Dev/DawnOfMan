import { createHash } from "node:crypto";

export function fingerprintOf(text: string): string {
  return createHash("sha256").update(text.replaceAll("\r\n", "\n")).digest("hex");
}
