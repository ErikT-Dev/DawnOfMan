import { expect, type Page } from "@playwright/test";
import { contrastBetween } from "../src/shared/contrastBetween";
import type { Colour } from "./Colour";
import { panelPatches } from "./panelPatches";
import { textsOnPanel } from "./textsOnPanel";

const LEAST_CONTRAST = 4.5;
const PANEL_PICTURES = [
  { picture: "/rock-panels/slate.webp", kind: "panel" },
  { picture: "/hide-panels/hide.webp", kind: "panel" },
  { picture: "/button-panels/hide.webp", kind: "panel" },
  { picture: "/button-panels/ochre.webp", kind: "panel" },
  { picture: "/button-panels/lavender.webp", kind: "panel" },
  { picture: "/button-panels/terracotta.webp", kind: "panel" },
  { picture: "/hide-panels/light-hide.webp", kind: "card" },
  { picture: "/hide-panels/light-hide-2.webp", kind: "card" },
  { picture: "/hide-panels/light-hide-3.webp", kind: "card" },
  { picture: "/hide-panels/pale-hide.webp", kind: "panel" },
  { picture: "/hide-panels/pale-card.webp", kind: "card" },
  { picture: "/hide-panels/pale-card-2.webp", kind: "card" },
  { picture: "/hide-panels/pale-card-3.webp", kind: "card" },
  { picture: "/map/label-gold.webp", kind: "label" },
  { picture: "/map/label-pale.webp", kind: "label" },
  { picture: "/map/label-easy-going.webp", kind: "label" },
  { picture: "/map/label-plenty.webp", kind: "label" },
  { picture: "/map/label-closed.webp", kind: "label" },
  { picture: "/map/label-action.webp", kind: "label" },
] as const;

type PanelPicture = (typeof PANEL_PICTURES)[number];

function laidOver(under: Colour, over: Colour): Colour {
  const [red, green, blue, alpha] = over;
  const seen = 1 - alpha;
  return [
    red * alpha + under[0] * seen,
    green * alpha + under[1] * seen,
    blue * alpha + under[2] * seen,
    1,
  ];
}

function hexOf([red, green, blue]: Colour): string {
  const channels = [red, green, blue].map((channel) => Math.round(channel).toString(16));
  return `#${channels.map((channel) => channel.padStart(2, "0")).join("")}`;
}

async function hardToReadOn(
  page: Page,
  { picture, kind }: PanelPicture,
): Promise<ReadonlyArray<string>> {
  const texts = await textsOnPanel(page, picture);
  if (texts.length === 0) {
    return [];
  }
  const patches = await panelPatches(page, picture, kind);
  return texts.flatMap(({ text, colour, layersOnPanel }) => {
    const contrasts = patches.map((patch) => {
      const ground = layersOnPanel.reduce(laidOver, patch);
      return contrastBetween(hexOf(laidOver(ground, colour)), hexOf(ground));
    });
    const worst = Math.min(...contrasts);
    return worst < LEAST_CONTRAST ? [`${text}: ${worst.toFixed(2)}`] : [];
  });
}

export async function expectReadableOnPanels(page: Page): Promise<void> {
  const hardToRead: string[] = [];
  for (const picture of PANEL_PICTURES) {
    hardToRead.push(...(await hardToReadOn(page, picture)));
  }
  expect([...new Set(hardToRead)]).toEqual([]);
}
