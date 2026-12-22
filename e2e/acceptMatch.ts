import { expectMatchStarted } from "./expectMatchStarted";
import type { Player } from "./Player";

export async function acceptMatch(players: ReadonlyArray<Player>): Promise<void> {
  for (const { page } of players) {
    await page.getByRole("button", { name: "Accept" }).click();
  }
  await expectMatchStarted(players.map(({ page }) => page));
}
