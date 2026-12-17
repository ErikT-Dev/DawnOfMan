import { expect, type Locator } from "@playwright/test";
import type { Player } from "./Player";

const MOST_ROUNDS_UNTIL_HEALTH_IS_0 = 8;

function unitToLoseOn(player: Player): Locator {
  return player.page.getByRole("heading", { name: "Choose a unit to lose" });
}

async function endTurnUntilChoiceOrNextTurn(player: Player, next: Player): Promise<boolean> {
  await player.page.getByRole("button", { name: "End turn" }).click();
  const yourTurn = next.page.getByText("Your turn");
  await expect
    .poll(async () => (await unitToLoseOn(player).isVisible()) || (await yourTurn.isVisible()))
    .toBe(true);
  return unitToLoseOn(player).isVisible();
}

async function endTurnLosingAUnitIfAsked(player: Player, next: Player): Promise<void> {
  if (await endTurnUntilChoiceOrNextTurn(player, next)) {
    await player.page
      .getByRole("list", { name: "Units to lose" })
      .getByRole("button")
      .first()
      .click();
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
  await expect(unitToLoseOn(starving)).toBeVisible();
}
