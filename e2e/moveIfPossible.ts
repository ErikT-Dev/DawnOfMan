import { expect } from "@playwright/test";
import { myUnits } from "../src/client/myUnits";
import { latestViewIn } from "./latestViewIn";
import type { WatchedPlayer } from "./WatchedPlayer";
import { tilesToChoose } from "./tilesToChoose";

type MovingPlayer = Pick<WatchedPlayer, "page" | "traffic">;

export async function moveIfPossible({ page, traffic }: MovingPlayer): Promise<void> {
  const view = latestViewIn(traffic);
  const units = page.getByRole("list", { name: "Your units", exact: true });
  const mover = view.own.tileChoices.units.find(({ move }) => move.length > 0);
  const to = mover?.move[0];
  if (mover === undefined || to === undefined) {
    return;
  }
  const place = myUnits(view).findIndex(({ at }) => at === mover.unit);
  const from = units.getByRole("button").nth(place);
  await from.focus();
  await page.keyboard.press("Enter");
  await expect(tilesToChoose(page)).toHaveCount(mover.move.length);
  await expect(tilesToChoose(page).first()).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(tilesToChoose(page).first()).toHaveText("Move");
  await page.keyboard.press("Enter");
  await expect.poll(() => myUnits(latestViewIn(traffic))[place]?.at).toBe(to);
}
