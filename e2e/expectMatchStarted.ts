import { expect, type Page } from "@playwright/test";

const MATCH_START_SEEN_WITHIN_MS = 8_000;

export async function expectMatchStarted(pages: ReadonlyArray<Page>): Promise<void> {
  for (const page of pages) {
    await expect(page.getByRole("heading", { name: "Round 1", exact: true })).toBeVisible({
      timeout: MATCH_START_SEEN_WITHIN_MS,
    });
  }
}
