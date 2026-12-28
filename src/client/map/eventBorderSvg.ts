import type { EventSpot } from "../../shared/EventSpot";
import { eventSpotColourToken } from "../eventSpotColourToken";
import { readDesignToken } from "../readDesignToken";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import { boardPictureSvg } from "./boardPictureSvg";
import { EVENT_BORDER_HEIGHT } from "./EVENT_BORDER_HEIGHT";

const SIDE_GAP = 2;
const HIDDEN_BEHIND_BOARD = 24;

export function eventBorderSvg(spot: EventSpot): string {
  const light = readDesignToken(eventSpotColourToken(spot));
  const dark = readDesignToken(`${eventSpotColourToken(spot)}-dark`);
  const top = BOARD_HEIGHT - HIDDEN_BEHIND_BOARD;
  const height = HIDDEN_BEHIND_BOARD + EVENT_BORDER_HEIGHT;
  return boardPictureSvg(
    `<linearGradient id="event"><stop offset="0" stop-color="${dark}"/><stop offset="0.5" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>` +
      `<rect x="${String(SIDE_GAP)}" width="${String(BOARD_WIDTH - 2 * SIDE_GAP)}" y="${String(top)}" height="${String(height)}" rx="12" fill="url(#event)"/>`,
  );
}
