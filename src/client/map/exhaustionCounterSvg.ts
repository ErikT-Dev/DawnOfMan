import type { Seat } from "../../shared/Seat";
import { readDesignToken } from "../readDesignToken";
import { STONE_PICTURE } from "./STONE_PICTURE";
import { stoneIconColourToken } from "./stoneIconColourToken";
import { wornPictureSvg } from "./wornPictureSvg";

const BARE_TREE = [
  '<path d="M100 98Q98 72 101 46" stroke-width="9"/>',
  '<path d="M101 48Q104 36 112 26M100 54Q96 38 86 30M100 72Q116 66 126 50" stroke-width="5.5"/>',
  '<path d="M99 78Q82 70 74 54" stroke-width="5.5"/>',
  '<path d="M118 62Q126 62 132 60M82 68Q74 70 68 68" stroke-width="4"/>',
  '<path d="M84 97Q100 92 118 97" stroke-width="5"/>',
].join("");
const TREE_ON_STONE = "scale(0.47) translate(-100 -63)";

export function exhaustionCounterSvg(seat: Seat): string {
  const colour = readDesignToken(stoneIconColourToken(false, seat));
  const look = `fill="none" stroke="${colour}" stroke-linecap="round" stroke-linejoin="round"`;
  return wornPictureSvg(STONE_PICTURE, `<g ${look} transform="${TREE_ON_STONE}">${BARE_TREE}</g>`);
}
