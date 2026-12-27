import type { Page } from "@playwright/test";

export async function differingPixels(page: Page, first: Buffer, second: Buffer): Promise<number> {
  return page.evaluate(
    async (pictures) => {
      const [one, other] = await Promise.all(
        pictures.map(async (picture) => {
          const image = new Image();
          image.src = `data:image/png;base64,${picture}`;
          await image.decode();
          const canvas = new OffscreenCanvas(image.width, image.height);
          const context = canvas.getContext("2d");
          context?.drawImage(image, 0, 0);
          const dots = context?.getImageData(0, 0, image.width, image.height).data.buffer;
          return new Uint32Array(dots ?? new ArrayBuffer(0));
        }),
      );
      if (one === undefined || other === undefined || one.length !== other.length) {
        return Number.POSITIVE_INFINITY;
      }
      return one.length === 0
        ? Number.POSITIVE_INFINITY
        : one.filter((dot, index) => dot !== other[index]).length;
    },
    [first.toString("base64"), second.toString("base64")],
  );
}
