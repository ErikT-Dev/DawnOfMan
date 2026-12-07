import type { HexPosition } from "./HexPosition.ts";
import type { StartLayout } from "./StartLayout.ts";

const START_RULE = /\*\*S2\.2\*\*([\s\S]*?)(?=\n- \*\*|$)/;
const PLAYER_COUNT = /(\d) players:(.*?)(?=\d players:|$)/g;
const SEAT_HEXES = /player \d on \((\d+),(\d+)\) and \((\d+),(\d+)\)/g;

function positionOf(column: string | undefined, row: string | undefined): HexPosition {
  return { column: Number(column) - 1, row: Number(row) - 1 };
}

export function readStartLayouts(setupText: string): ReadonlyArray<StartLayout> {
  const ruleText = (START_RULE.exec(setupText)?.[1] ?? "").replace(/\s+/g, " ");
  const layouts = [...ruleText.matchAll(PLAYER_COUNT)].map((match) => ({
    players: Number(match[1]),
    seats: [...(match[2] ?? "").matchAll(SEAT_HEXES)].map((seat) => [
      positionOf(seat[1], seat[2]),
      positionOf(seat[3], seat[4]),
    ]),
  }));
  if (layouts.length === 0 || layouts.some((layout) => layout.seats.length !== layout.players)) {
    throw new Error("Rule S2.2 must give each player's 2 start hexes as (column,row)");
  }
  return layouts;
}
