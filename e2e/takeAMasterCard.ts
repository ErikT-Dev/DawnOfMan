import { expect, type Page } from "@playwright/test";
import type { CardToUse } from "./CardToUse";
import { discoveriesWindow } from "./discoveriesWindow";
import { discoverTechs } from "./discoverTechs";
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

export async function takeAMasterCard(
  page: Page,
  { card, tech, otherTech }: CardToUse,
): Promise<void> {
  const cardName = String(card);
  expect((await rowCardTechs(page, cardName)).join()).toContain(`${tech} ${MASTER_TECH}`);
  await takeCard(page, cardName);
  const techs = discoveriesWindow(page)
    .getByRole("list", { name: "Cards held", exact: true })
    .getByRole("list", { name: `Card ${cardName} techs`, exact: true });
  await discoverTechs(page, [tech, otherTech]);
  for (const name of [tech, otherTech]) {
    await expect(techs).toContainText(`✓ ${name}`);
  }
  const mastered = techs.getByText(MASTERED);
  await expect(mastered).toHaveCount(0);
  const craftBefore = await craftOf(page);
  await discoveriesWindow(page)
    .getByRole("button", { name: `Master ${tech}`, exact: true })
    .click();
  await expect(mastered).toBeVisible();
  await expect.poll(async () => craftOf(page)).toBe(craftBefore + CRAFT_FOR_MASTERING);
}
