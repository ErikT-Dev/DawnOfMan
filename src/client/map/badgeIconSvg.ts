import type { Seat } from "../../shared/Seat";
import { readDesignToken } from "../readDesignToken";
import { iconSvgGroup } from "./iconSvgGroup";
import type { PieceBadge } from "./PieceBadge";
import { STONE_PICTURE } from "./STONE_PICTURE";
import { stoneIconColourToken } from "./stoneIconColourToken";
import { wornPictureSvg } from "./wornPictureSvg";

const ICON_SIZE = 35;
const TAPPED_ICON_SIZE = 31;

export function badgeIconSvg({ piece, isTapped }: PieceBadge, seat: Seat): string {
  const icon = iconSvgGroup(piece, {
    centreX: 0,
    centreY: 0,
    size: isTapped ? TAPPED_ICON_SIZE : ICON_SIZE,
    colour: readDesignToken(stoneIconColourToken(isTapped, seat)),
  });
  return wornPictureSvg(STONE_PICTURE, icon);
}
