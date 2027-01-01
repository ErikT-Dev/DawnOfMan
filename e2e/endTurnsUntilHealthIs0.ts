import { expect } from "@playwright/test";
import { endTurn } from "./endTurn";
import { endTurnUntilChoiceOrNextTurn } from "./endTurnUntilChoiceOrNextTurn";
import type { Player } from "./Player";
import { unitToLoseOn } from "./unitToLoseOn";

const MOST_ROUNDS_UNTIL_HEALTH_IS_0 = 8;

export async function endTurnsUntilHealthIs0(starving: Player, other: Player): Promise<void> {
  for (let round = 1; round <= MOST_ROUNDS_UNTIL_HEALTH_IS_0; round += 1) {
    if (await endTurnUntilChoiceOrNextTurn(starving, other)) {
      return;
    }
    await endTurn(other, starving);
  }
  await expect(unitToLoseOn(starving.page)).toBeVisible();
}
