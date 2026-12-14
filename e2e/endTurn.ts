import { expect } from "@playwright/test";
import type { Player } from "./Player";

export async function endTurn(player: Player, next: Player): Promise<void> {
  await player.page.getByRole("button", { name: "End turn" }).click();
  await expect(next.page.getByText("Your turn")).toBeVisible();
}
