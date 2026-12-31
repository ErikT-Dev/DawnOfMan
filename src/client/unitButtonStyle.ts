import type { CSSProperties } from "react";
import type { TilePlace } from "./TilePlace";
import type { UnitMapButton } from "./UnitMapButton";

const FROM_THE_MIDDLE = { across: 0.6, up: 0.53 } as const;
const SIDE = { forage: -1, hunt: 1 } as const;
const TEXT_SIZE = { perRadius: 0.18, most: 22 } as const;
const SMALL_TEXT_SIZE = { perRadius: 0.25, most: 13 } as const;
const SIDE_PADDING = { most: "0.95em", perRadius: 0.25, noneAtRadius: 24 } as const;

export function unitButtonStyle(
  { x, y, hexRadius }: TilePlace,
  action: UnitMapButton["action"],
): CSSProperties {
  const { across, up } = FROM_THE_MIDDLE;
  const textSizes = [TEXT_SIZE, SMALL_TEXT_SIZE].map(({ perRadius, most }) =>
    Math.min(most, hexRadius * perRadius),
  );
  const { most, perRadius, noneAtRadius } = SIDE_PADDING;
  return {
    left: `calc(50% + ${String(x + SIDE[action] * hexRadius * across)}px)`,
    top: `calc(50% + ${String(y - hexRadius * up)}px)`,
    paddingInline: `min(${most}, ${String((hexRadius - noneAtRadius) * perRadius)}px)`,
    fontSize: Math.max(...textSizes),
  };
}
