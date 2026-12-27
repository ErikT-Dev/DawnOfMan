import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import type { HexSpan } from "./HexSpan";

type HexSpans = {
  readonly across: HexSpan;
  readonly down: HexSpan;
};

function spanOf(values: ReadonlyArray<number>): HexSpan {
  const lowest = Math.min(...values);
  const highest = Math.max(...values);
  return { middle: (lowest + highest) / 2, size: highest - lowest };
}

export function spanOfHexes(hexes: ReadonlyArray<HexKey>): HexSpans {
  const centres = hexes.map(hexCentre);
  return {
    across: spanOf(centres.map(([x]) => x)),
    down: spanOf(centres.map(([, z]) => z)),
  };
}
