import { iconColourToken } from "../icons/iconColourToken";
import { readDesignToken } from "../readDesignToken";
import { BOARD_PICTURE } from "./BOARD_PICTURE";
import { boardAmountsSvg } from "./boardAmountsSvg";
import type { HexBoard } from "./HexBoard";
import { iconSvgGroup } from "./iconSvgGroup";
import { wornPictureSvg } from "./wornPictureSvg";

const PIXELS_PER_UNIT = 2;
const ICONS_Y = 33;

function icons({ extra, working }: HexBoard): string {
  const extraIcon = iconSvgGroup(extra, {
    centreX: 62,
    centreY: ICONS_Y,
    size: 41,
    colour: readDesignToken("--colour-board-ink"),
  });
  if (working === null) {
    return extraIcon;
  }
  const colour = readDesignToken(iconColourToken(working, "own-light") ?? "--colour-icon");
  return extraIcon + iconSvgGroup(working, { centreX: 138, centreY: ICONS_Y, size: 32, colour });
}

export function hexBoardSvg(board: HexBoard): string {
  return wornPictureSvg(
    { ...BOARD_PICTURE, pixelsPerUnit: PIXELS_PER_UNIT },
    icons(board) + boardAmountsSvg(board.amounts),
  );
}
