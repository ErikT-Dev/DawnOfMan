import { expect } from "@playwright/test";
import { endTurnUntilChoiceOrNextTurn } from "./endTurnUntilChoiceOrNextTurn";
import { loseFirstUnit } from "./loseFirstUnit";
import type { Player } from "./Player";

export async function endTurnLosingAUnitIfAsked(player: Player, next: Player): Promise<void> {
  if (await endTurnUntilChoiceOrNextTurn(player, next)) {
    await loseFirstUnit(player.page);
    await expect(next.page.getByText("Your turn", { exact: true })).toBeVisible();
  }
}
