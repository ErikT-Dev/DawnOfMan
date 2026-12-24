import { expect, type Page } from "@playwright/test";
import type { CardToUse } from "./CardToUse";
import { discoveriesWindow } from "./discoveriesWindow";
import { discoverTechs } from "./discoverTechs";
import { ownBoard } from "./ownBoard";
import { rowCardTechs } from "./rowCardTechs";
import { takeCard } from "./takeCard";

const MASTER_TECH = "Master: ";
const CRAFT_TRACK = /Craft\s*(?<craft>\d+)/u;
const CRAFT_FOR_MASTERING = 2;

async function craftOf(page: Page): Promise<number> {
  const tracks = (await ownBoard(page).getByLabel("Tracks").textContent()) ?? "";
  return Number(CRAFT_TRACK.exec(tracks)?.groups?.["craft"] ?? "-1");
}

export async function takeAMasterCard(
  page: Page,
  { card, tech, otherTech }: CardToUse,
): Promise<void> {
  const cardName = String(card);
  expect((await rowCardTechs(page, cardName)).join()).toContain(`${tech}: ${MASTER_TECH}`);
  await takeCard(page, cardName);
  const techs = discoveriesWindow(page)
    .getByRole("list", { name: "Cards held", exact: true })
    .getByRole("list", { name: `Card ${cardName} techs`, exact: true });
  await discoverTechs(page, [tech, otherTech]);
  await expect(techs).toContainText(`${tech}, discovered: ${MASTER_TECH}`);
  await expect(techs).toContainText(`${otherTech}, discovered`);
  const craftBefore = await craftOf(page);
  await discoveriesWindow(page)
    .getByRole("button", { name: `Master ${tech}`, exact: true })
    .click();
  await expect(techs).toContainText(`${tech}, discovered, mastered: ${MASTER_TECH}`);
  await expect.poll(async () => craftOf(page)).toBe(craftBefore + CRAFT_FOR_MASTERING);
}
