import { expect } from "@playwright/test";
import { loseFirstUnit } from "./loseFirstUnit";
import type { Player } from "./Player";
import { unitToLoseOn } from "./unitToLoseOn";

const MOST_ROUNDS_UNTIL_HEALTH_IS_0 = 8;

async function endTurnUntilChoiceOrNextTurn(player: Player, next: Player): Promise<boolean> {
  await player.page.getByRole("button", { name: "End turn" }).click();
  const yourTurn = next.page.getByText("Your turn");
  await expect
    .poll(async () => (await unitToLoseOn(player.page).isVisible()) || (await yourTurn.isVisible()))
    .toBe(true);
  return unitToLoseOn(player.page).isVisible();
}

async function endTurnLosingAUnitIfAsked(player: Player, next: Player): Promise<void> {
  if (await endTurnUntilChoiceOrNextTurn(player, next)) {
    await loseFirstUnit(player.page);
    await expect(next.page.getByText("Your turn")).toBeVisible();
  }
}

export async function endTurnsUntilHealthIs0(starving: Player, other: Player): Promise<void> {
  for (let round = 1; round <= MOST_ROUNDS_UNTIL_HEALTH_IS_0; round += 1) {
    if (await endTurnUntilChoiceOrNextTurn(starving, other)) {
      return;
    }
    await endTurnLosingAUnitIfAsked(other, starving);
  }
  await expect(unitToLoseOn(starving.page)).toBeVisible();
}
