import type { CSSProperties } from "react";
import type { TilePlace } from "./TilePlace";

const ABOVE_THE_MIDDLE = { above_board: 0.55, middle: 0 } as const;
const TEXT_SIZE = { perRadius: 0.175, least: 13, most: 22 };

export function tileLabelStyle(
  { x, y, hexRadius }: TilePlace,
  spot: keyof typeof ABOVE_THE_MIDDLE,
): CSSProperties {
  const { perRadius, least, most } = TEXT_SIZE;
  return {
    left: `calc(50% + ${String(x)}px)`,
    top: `calc(50% + ${String(y - hexRadius * ABOVE_THE_MIDDLE[spot])}px)`,
    fontSize: Math.min(most, Math.max(least, hexRadius * perRadius)),
  };
}
