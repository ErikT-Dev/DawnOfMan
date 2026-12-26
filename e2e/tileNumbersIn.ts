import { LAND_TYPES } from "../src/shared/LAND_TYPES";

const LANDS = LAND_TYPES.join("|");

const TILE_NUMBERS: ReadonlyArray<RegExp> = [
  new RegExp(`\\b(?:hex|tile|${LANDS})[ ,:(]*(?:number|no\\.?)? *#?\\d+\\b(?! (?:hex|tile))`, "iu"),
  new RegExp(`\\d *[,:)] *(?:${LANDS})\\b`, "iu"),
  /(?<![\d.,])[-\u2212]?\d{1,2},[-\u2212]?\d{1,2}(?!\d)/u,
  /(?<![\d.,])[-\u2212]?\d{1,2}\s*,\s*[-\u2212]\d{1,2}(?!\d|\s+[a-z])/iu,
  /\(\s*[-\u2212]?\d{1,2}\s*[,;]\s*[-\u2212]?\d{1,2}\s*\)/u,
];

export function tileNumbersIn(texts: ReadonlyArray<string>): ReadonlyArray<string> {
  return texts.filter((text) => TILE_NUMBERS.some((tileNumber) => tileNumber.test(text)));
}
