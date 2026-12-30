import type { Page } from "@playwright/test";
import type { Colour } from "./Colour";

const LETTER_PX = 7;
const EDGE_SHARES = { panel: 0, card: 0.05, label: 0.33 } as const;

export async function panelPatches(
  page: Page,
  picture: string,
  kind: keyof typeof EDGE_SHARES,
): Promise<ReadonlyArray<Colour>> {
  return page.evaluate(
    async ({ size, address, edgeShare }) => {
      const panel = new Image();
      panel.src = address;
      await panel.decode();
      const canvas = document.createElement("canvas");
      const edge = panel.height * edgeShare;
      const width = panel.width - 2 * edge;
      const height = panel.height - 2 * edge;
      canvas.width = Math.floor(width / size);
      canvas.height = Math.floor(height / size);
      const pen = canvas.getContext("2d");
      if (pen === null) {
        throw new Error("the browser cannot draw");
      }
      pen.imageSmoothingQuality = "high";
      pen.drawImage(panel, edge, edge, width, height, 0, 0, canvas.width, canvas.height);
      const pixels = pen.getImageData(0, 0, canvas.width, canvas.height).data;
      const patches: Colour[] = [];
      for (let at = 0; at < pixels.length; at += 4) {
        patches.push([pixels[at] ?? 0, pixels[at + 1] ?? 0, pixels[at + 2] ?? 0, 1]);
      }
      patches.sort((one, other) => one[0] + one[1] + one[2] - other[0] - other[1] - other[2]);
      return [patches.at(0), patches.at(-1)].filter((patch) => patch !== undefined);
    },
    { size: LETTER_PX, address: picture, edgeShare: EDGE_SHARES[kind] },
  );
}
