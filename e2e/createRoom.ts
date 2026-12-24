import { chooseUsername } from "./chooseUsername";
import type { Player } from "./Player";

export async function createRoom(
  player: Player,
  { isPublic = false, size = 2 }: { readonly isPublic?: boolean; readonly size?: number } = {},
): Promise<string> {
  const { page } = player;
  await page.goto("/");
  await chooseUsername(player);
  await page.getByRole("radio", { name: isPublic ? "Public" : "Private" }).check();
  await page.getByRole("combobox", { name: "Players" }).selectOption(String(size));
  await page.getByRole("button", { name: "Create room" }).click();
  return (await page.getByRole("definition").innerText()).trim();
}
