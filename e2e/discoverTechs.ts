import type { Page } from "@playwright/test";
import { ownBoard } from "./ownBoard";

export async function discoverTechs(page: Page, techs: ReadonlyArray<string>): Promise<void> {
  const discover = ownBoard(page).getByRole("group", { name: "Discover techs" });
  for (const tech of techs) {
    await discover.getByRole("checkbox", { name: tech, exact: true }).check();
  }
  await discover.getByRole("button", { name: "Discover" }).click();
}
