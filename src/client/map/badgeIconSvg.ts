import { PLAYER_COLOURS } from "../../shared/PLAYER_COLOURS";
import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import { iconSvgGroup } from "./iconSvgGroup";
import { PAINTING_FRAMES } from "./paintings/PAINTING_FRAMES";
import type { PieceBadge } from "./PieceBadge";
import { wornPictureSvg } from "./wornPictureSvg";

const ICON_SIZE = 35;
const TAPPED_ICON_SIZE = 31;
const PIXELS_PER_UNIT = 3;

function iconColourToken(isTapped: boolean, seat: Seat): string {
  if (isTapped) {
    return `${playerColourToken(seat)}-tapped`;
  }
  return PLAYER_COLOURS[seat] === "yellow" ? "--colour-badge-icon-dark" : "--colour-badge-icon";
}

export function badgeIconSvg({ piece, isTapped }: PieceBadge, seat: Seat): string {
  const { width, height, pointX, pointY } = PAINTING_FRAMES.badge;
  const box = { left: -pointX, top: -pointY, width, height, pixelsPerUnit: PIXELS_PER_UNIT };
  const icon = iconSvgGroup(piece, {
    centreX: 0,
    centreY: 0,
    size: isTapped ? TAPPED_ICON_SIZE : ICON_SIZE,
    colour: readDesignToken(iconColourToken(isTapped, seat)),
  });
  return wornPictureSvg(box, icon);
}
