import type { EventSpot } from "../../shared/EventSpot";
import { eventSpotColourToken } from "../eventSpotColourToken";
import { readDesignToken } from "../readDesignToken";
import { BOARD_HEIGHT, BOARD_WIDTH } from "./BOARD_SIZE";
import { EVENT_BORDER_HEIGHT } from "./EVENT_BORDER_HEIGHT";

const SIDE_GAP = 2;
const HIDDEN_BEHIND_BOARD = 24;

function shading(spot: EventSpot, index: number): string {
  const light = readDesignToken(eventSpotColourToken(spot));
  const dark = readDesignToken(`${eventSpotColourToken(spot)}-dark`);
  return `<linearGradient id="event${String(index)}"><stop offset="0" stop-color="${dark}"/><stop offset="0.5" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>`;
}

export function eventBorderSvg(spots: ReadonlyArray<EventSpot>): string {
  if (spots.length === 0) {
    return "";
  }
  const top = BOARD_HEIGHT - HIDDEN_BEHIND_BOARD;
  const height = HIDDEN_BEHIND_BOARD + EVENT_BORDER_HEIGHT;
  const place = `y="${String(top)}" height="${String(height)}"`;
  const part = BOARD_WIDTH / spots.length;
  const bars = [...spots.keys()].map(
    (index) =>
      `<rect x="${String(index * part)}" width="${String(part)}" ${place} fill="url(#event${String(index)})"/>`,
  );
  return [
    ...spots.map(shading),
    `<clipPath id="event-border"><rect x="${String(SIDE_GAP)}" width="${String(BOARD_WIDTH - 2 * SIDE_GAP)}" ${place} rx="12"/></clipPath>`,
    `<g clip-path="url(#event-border)">${bars.join("")}</g>`,
  ].join("");
}
