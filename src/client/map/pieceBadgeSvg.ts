import type { Seat } from "../../shared/Seat";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import { iconSvgGroup } from "./iconSvgGroup";
import type { PieceBadge } from "./PieceBadge";

const SIZE = 64;
const RING_RADIUS = 28;
const RING_WIDTH = 5;
const ICON_SIZE = 38;

export function pieceBadgeSvg({ piece, isTapped }: PieceBadge, seat: Seat): string {
  const player = readDesignToken(playerColourToken(seat));
  const dark = readDesignToken("--colour-ground");
  const fill = isTapped ? dark : player;
  const ring = isTapped ? player : dark;
  const dashes = isTapped ? ' stroke-dasharray="9 6"' : "";
  const icon = iconSvgGroup(piece, {
    centreX: SIZE / 2,
    centreY: SIZE / 2,
    size: ICON_SIZE,
    colour: isTapped ? player : readDesignToken("--colour-text"),
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${String(SIZE * 2)}" height="${String(SIZE * 2)}" viewBox="0 0 ${String(SIZE)} ${String(SIZE)}"><circle cx="${String(SIZE / 2)}" cy="${String(SIZE / 2)}" r="${String(RING_RADIUS)}" fill="${fill}" stroke="${ring}" stroke-width="${String(RING_WIDTH)}"${dashes}/>${icon}</svg>`;
}
