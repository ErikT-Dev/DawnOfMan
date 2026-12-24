import type { Locator, Page } from "@playwright/test";

export function closeVoteOn(page: Page): Locator {
  return page.getByRole("region", { name: "Close the match?" });
}
