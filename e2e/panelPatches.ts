import type { Page } from "@playwright/test";
import type { Colour } from "./Colour";

const LETTER_PX = 7;

export async function panelPatches(page: Page, picture: string): Promise<ReadonlyArray<Colour>> {
  return page.evaluate(
    async ({ size, address }) => {
      const panel = new Image();
      panel.src = address;
      await panel.decode();
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(panel.width / size);
      canvas.height = Math.floor(panel.height / size);
      const pen = canvas.getContext("2d");
      if (pen === null) {
        throw new Error("the browser cannot draw");
      }
      pen.imageSmoothingQuality = "high";
      pen.drawImage(panel, 0, 0, canvas.width, canvas.height);
      const pixels = pen.getImageData(0, 0, canvas.width, canvas.height).data;
      const patches: Colour[] = [];
      for (let at = 0; at < pixels.length; at += 4) {
        patches.push([pixels[at] ?? 0, pixels[at + 1] ?? 0, pixels[at + 2] ?? 0, 1]);
      }
      patches.sort((one, other) => one[0] + one[1] + one[2] - other[0] - other[1] - other[2]);
      return [patches.at(0), patches.at(-1)].filter((patch) => patch !== undefined);
    },
    { size: LETTER_PX, address: picture },
  );
}
