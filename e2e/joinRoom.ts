import type { Player } from "./Player";

export async function joinRoom(player: Player, code: string): Promise<void> {
  await player.page.goto("/");
  await player.page.getByRole("textbox", { name: "Username" }).fill(player.username);
  await player.page.getByRole("textbox", { name: "Room code" }).fill(code);
  await player.page.getByRole("button", { name: "Join room" }).click();
}
