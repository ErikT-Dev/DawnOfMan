import { expect } from "@playwright/test";
import { closeGameWindow } from "./closeGameWindow";
import type { Player } from "./Player";
import { unitToLoseOn } from "./unitToLoseOn";

export async function endTurnUntilChoiceOrNextTurn(player: Player, next: Player): Promise<boolean> {
  await closeGameWindow(player.page);
  await player.page.getByRole("button", { name: "End turn" }).click();
  const unitToLose = unitToLoseOn(player.page);
  const yourTurn = next.page.getByText("Your turn", { exact: true });
  await expect
    .poll(async () => (await unitToLose.isVisible()) || (await yourTurn.isVisible()))
    .toBe(true);
  return unitToLose.isVisible();
}
