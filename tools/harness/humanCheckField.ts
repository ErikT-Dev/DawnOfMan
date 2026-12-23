import { randomUUID } from "node:crypto";

export function humanCheckField(isHuman: boolean): Readonly<Record<string, string>> {
  return isHuman ? { humanCheck: randomUUID() } : {};
}
