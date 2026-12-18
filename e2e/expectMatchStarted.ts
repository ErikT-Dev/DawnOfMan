import { expect, type Page } from "@playwright/test";
import { WAITING_ROOM_REFRESH_MS } from "../src/client/WAITING_ROOM_REFRESH_MS";

const SCREEN_CHANGE_MS = 5_000;
const MATCH_START_SEEN_WITHIN_MS = WAITING_ROOM_REFRESH_MS + SCREEN_CHANGE_MS;

export async function expectMatchStarted(pages: ReadonlyArray<Page>): Promise<void> {
  for (const page of pages) {
    await expect(page.getByRole("heading", { name: "Round 1" })).toBeVisible({
      timeout: MATCH_START_SEEN_WITHIN_MS,
    });
  }
}
