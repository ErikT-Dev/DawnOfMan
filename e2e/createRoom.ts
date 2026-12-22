import type { Player } from "./Player";

export async function createRoom(player: Player): Promise<string> {
  await player.page.goto("/");
  await player.page.getByRole("textbox", { name: "Username" }).fill(player.username);
  await player.page.getByRole("button", { name: "Create room" }).click();
  return (await player.page.getByRole("definition").innerText()).trim();
}
