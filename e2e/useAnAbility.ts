import { expect, type Page } from "@playwright/test";
import type { CardToUse } from "./CardToUse";
import { closeGameWindow } from "./closeGameWindow";
import { discoverTechs } from "./discoverTechs";
import { ownBoard } from "./ownBoard";
import { rowCardTechs } from "./rowCardTechs";
import { takeCard } from "./takeCard";

const FOOD_TRACK = /Food\s*(?<food>\d+) of/u;

async function foodOf(page: Page): Promise<number> {
  const tracks = (await ownBoard(page).getByLabel("Tracks").textContent()) ?? "";
  return Number(FOOD_TRACK.exec(tracks)?.groups?.["food"] ?? "-1");
}

export async function useAnAbility(
  page: Page,
  { card, tech, otherTech }: CardToUse,
): Promise<void> {
  const cardName = String(card);
  expect((await rowCardTechs(page, cardName)).join()).toContain(`${tech}: Ability: `);
  await takeCard(page, cardName);
  await discoverTechs(page, [tech, otherTech]);
  await closeGameWindow(page);
  const abilities = ownBoard(page).getByRole("list", { name: "Abilities" });
  const use = abilities.getByRole("button", { name: `Use ${tech}`, exact: true });
  await expect(use).toBeVisible();
  const foodBefore = await foodOf(page);
  await use.click();
  await expect.poll(async () => foodOf(page)).toBeGreaterThan(foodBefore);
}
