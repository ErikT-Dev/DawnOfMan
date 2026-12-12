import { createHash } from "node:crypto";
import { expect } from "@playwright/test";

const SEED_FIELD = /"seed"\s*:/u;

export function expectNothingHidden(
  messages: ReadonlyArray<string>,
  hiddenTokens: ReadonlyArray<string>,
): void {
  const hidden = hiddenTokens.flatMap((token) => [
    token,
    createHash("sha256").update(token).digest("hex"),
  ]);
  const leaks = messages.filter(
    (message) => SEED_FIELD.test(message) || hidden.some((value) => message.includes(value)),
  );
  expect(messages.length).toBeGreaterThan(0);
  expect(leaks).toEqual([]);
}
