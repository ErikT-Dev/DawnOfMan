import sharp from "sharp";
import { isCavePaint } from "./isCavePaint.ts";

const SHADES = 32;
const STEP = 256 / SHADES;

const IS_CAVE_PAINT: ReadonlyArray<boolean> = Array.from({ length: SHADES ** 3 }, (unused, at) => {
  const [red = 0, green = 0, blue = 0] = [
    Math.floor(at / SHADES ** 2),
    Math.floor(at / SHADES) % SHADES,
    at % SHADES,
  ].map((shade) => (shade + 0.5) * STEP);
  return isCavePaint(red, green, blue);
});

function shadeAt(pixels: Readonly<Uint8Array>, at: number): number {
  return Math.floor((pixels[at] ?? 0) / STEP);
}

export async function otherColoursIn(file: string): Promise<number> {
  const pixels = await sharp(file).removeAlpha().raw().toBuffer();
  let others = 0;
  for (let at = 0; at < pixels.length; at += 3) {
    const place =
      (shadeAt(pixels, at) * SHADES + shadeAt(pixels, at + 1)) * SHADES + shadeAt(pixels, at + 2);
    others += IS_CAVE_PAINT[place] === true ? 0 : 1;
  }
  return (100 * others) / (pixels.length / 3);
}
