import { expect, type Page } from "@playwright/test";
import { SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS } from "./SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS";

export async function expectConfirmEmailFocused(page: Page): Promise<void> {
  await expect(page.getByRole("region", { name: "Confirm your email address" })).toBeFocused({
    timeout: SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS,
  });
}
