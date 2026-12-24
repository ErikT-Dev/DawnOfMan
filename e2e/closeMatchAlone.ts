import { expect } from "@playwright/test";
import { PROTOCOL_VERSION } from "../src/shared/PROTOCOL_VERSION";
import type { Player } from "./Player";
import { sessionTokenOf } from "./sessionTokenOf";

export async function closeMatchAlone({ page }: Player, code: string): Promise<void> {
  const data = {
    type: "call_close_vote",
    protocolVersion: PROTOCOL_VERSION,
    token: await sessionTokenOf(page),
    code,
  };
  const answer = await page.request.post("/api/site", { data });
  expect(answer.ok()).toBe(true);
}
