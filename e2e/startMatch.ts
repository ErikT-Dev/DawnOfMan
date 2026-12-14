import { expect } from "@playwright/test";
import type { Player } from "./Player";

export async function startMatch(first: Player, second: Player): Promise<void> {
  await first.page.goto("/");
  await first.page.getByRole("textbox", { name: "Username" }).fill(first.username);
  await first.page.getByRole("button", { name: "Create room" }).click();
  const code = (await first.page.getByRole("definition").innerText()).trim();
  await second.page.goto("/");
  await second.page.getByRole("textbox", { name: "Username" }).fill(second.username);
  await second.page.getByRole("textbox", { name: "Room code" }).fill(code);
  await second.page.getByRole("button", { name: "Join room" }).click();
  for (const { page } of [first, second]) {
    await page.getByRole("button", { name: "Accept" }).click();
  }
  for (const { page } of [first, second]) {
    await expect(page.getByRole("heading", { name: "Round 1" })).toBeVisible();
  }
}
