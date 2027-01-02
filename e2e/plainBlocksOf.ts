import type { Page } from "@playwright/test";

const BLOCK = 40;
const LEAST_COLOURS = 8;

export async function plainBlocksOf(page: Page, picture: Buffer): Promise<ReadonlyArray<string>> {
  return page.evaluate(
    async ({ source, size, leastColours }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${source}`;
      await image.decode();
      const canvas = new OffscreenCanvas(image.width, image.height);
      const context = canvas.getContext("2d");
      context?.drawImage(image, 0, 0);
      const places = Array.from(
        Array(Math.floor(image.width / size) * Math.floor(image.height / size)).keys(),
        (index) => {
          const perRow = Math.floor(image.width / size);
          return { x: (index % perRow) * size, y: Math.floor(index / perRow) * size };
        },
      );
      return places
        .filter(({ x, y }) => {
          const block = context?.getImageData(x, y, size, size).data.buffer;
          return new Set(new Uint32Array(block ?? new ArrayBuffer(0))).size < leastColours;
        })
        .map(({ x, y }) => `${String(x)},${String(y)}`);
    },
    { source: picture.toString("base64"), size: BLOCK, leastColours: LEAST_COLOURS },
  );
}
