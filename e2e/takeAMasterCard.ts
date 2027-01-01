import { expect, type Page } from "@playwright/test";
import type { CardToUse } from "./CardToUse";
import { discoveriesWindow } from "./discoveriesWindow";
import { discoverTech } from "./discoverTech";
import { ownBoard } from "./ownBoard";
import { rowCardTechs } from "./rowCardTechs";
import { takeCard } from "./takeCard";

const MASTER_TECH = "Master: ";
const MASTERED = /^(?:.*, )?mastered$/u;
const CRAFT_TRACK = /Craft\s*(?<craft>\d+)/u;
const CRAFT_FOR_MASTERING = 2;

async function craftOf(page: Page): Promise<number> {
  const tracks = (await ownBoard(page).getByLabel("Tracks").textContent()) ?? "";
  return Number(CRAFT_TRACK.exec(tracks)?.groups?.["craft"] ?? "-1");
}

export async function takeAMasterCard(page: Page, { card, tech }: CardToUse): Promise<void> {
  const cardName = String(card);
  expect((await rowCardTechs(page, cardName)).join()).toContain(`${tech} ${MASTER_TECH}`);
  await takeCard(page, cardName);
  const techs = discoveriesWindow(page)
    .getByRole("list", { name: "Cards held", exact: true })
    .getByRole("list", { name: `Card ${cardName} discoveries`, exact: true });
  await discoverTech(page, tech);
  await expect(techs).toContainText(`✓ ${tech}`);
  const mastered = techs.getByText(MASTERED);
  await expect(mastered).toHaveCount(0);
  const craftBefore = await craftOf(page);
  await discoveriesWindow(page)
    .getByRole("button", { name: `Master ${tech}`, exact: true })
    .click();
  await expect(mastered).toBeVisible();
  await expect.poll(async () => craftOf(page)).toBe(craftBefore + CRAFT_FOR_MASTERING);
}
