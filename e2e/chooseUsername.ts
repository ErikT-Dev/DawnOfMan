import { expect } from "@playwright/test";
import type { Player } from "./Player";

export async function chooseUsername({ page, username }: Player): Promise<void> {
  const field = page.getByRole("textbox", { name: "Username" });
  await expect(field).not.toHaveValue("");
  await field.fill(username);
}
