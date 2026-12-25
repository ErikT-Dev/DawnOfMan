import { expect } from "@playwright/test";
import type { Player } from "./Player";
import { SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS } from "./SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS";

export async function chooseUsername({ page, username }: Player): Promise<void> {
  const field = page.getByRole("textbox", { name: "Username" });
  await expect(field).not.toHaveValue("", { timeout: SEEN_ON_A_SLOW_COMPUTER_WITHIN_MS });
  await field.fill(username);
}
