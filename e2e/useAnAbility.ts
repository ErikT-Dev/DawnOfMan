import { expect, type Page } from "@playwright/test";
import type { CardToUse } from "./CardToUse";
import { closeGameWindow } from "./closeGameWindow";
import { discoverTech } from "./discoverTech";
import { ownBoard } from "./ownBoard";
import { rowCardTechs } from "./rowCardTechs";
import { takeCard } from "./takeCard";
import { tilesToChoose } from "./tilesToChoose";

const ANSWER_TIME_MS = 10_000;
const FOOD_TRACK = /Food\s*(?<food>\d+) of/u;

async function foodOf(page: Page): Promise<number> {
  const tracks = (await ownBoard(page).getByLabel("Food and Health").textContent()) ?? "";
  return Number(FOOD_TRACK.exec(tracks)?.groups?.["food"] ?? "-1");
}

export async function useAnAbility(page: Page, { card, tech }: CardToUse): Promise<void> {
  const cardName = String(card);
  expect((await rowCardTechs(page, cardName)).join()).toContain(`${tech} Ability: `);
  await takeCard(page, cardName);
  await discoverTech(page, tech);
  await closeGameWindow(page);
  const abilities = ownBoard(page).getByRole("list", { name: "Abilities" });
  const use = abilities.getByRole("button", { name: `Use ${tech}`, exact: true });
  await expect(use).toBeVisible();
  const foodBefore = await foodOf(page);
  await use.click();
  const human = tilesToChoose(page)
    .and(page.getByRole("button", { name: /^Use this: / }))
    .first();
  await expect(async () => {
    expect((await human.isVisible()) || (await foodOf(page)) > foodBefore).toBe(true);
  }).toPass({ timeout: ANSWER_TIME_MS });
  if (await human.isVisible()) {
    await human.click();
    await tilesToChoose(page)
      .and(page.getByRole("button", { name: /^Use: / }))
      .click();
  }
  await expect.poll(async () => foodOf(page)).toBeGreaterThan(foodBefore);
}
