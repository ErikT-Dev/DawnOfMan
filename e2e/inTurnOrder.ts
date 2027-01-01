import { expect } from "@playwright/test";
import type { Player } from "./Player";

export async function inTurnOrder(ann: Player, bob: Player): Promise<readonly [Player, Player]> {
  await expect(ann.page.getByText(/^(Your turn|.+'s turn)$/u)).toBeVisible();
  const isAnnFirst = await ann.page.getByText("Your turn", { exact: true }).isVisible();
  return isAnnFirst ? [ann, bob] : [bob, ann];
}
