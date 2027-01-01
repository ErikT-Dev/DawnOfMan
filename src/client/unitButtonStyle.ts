import type { CSSProperties } from "react";
import type { TilePlace } from "./TilePlace";
import type { UnitButtonLayout } from "./UnitButtonLayout";
import type { UnitMapButton } from "./UnitMapButton";

const ABOVE_THE_MIDDLE = 0.53;
const ACROSS = {
  side_by_side: { forage: -0.6, hunt: 0.6 },
  side_by_side_with_extra: { forage: -0.53, hunt: 0.65 },
  stacked: { forage: 0, hunt: 0 },
} as const;
const TEXT_SIZE = { perRadius: 0.18, most: 22 } as const;
const SMALL_TEXT_SIZE = { perRadius: 0.25, most: 13 } as const;
const SMALL_STACKED_TEXT_SIZE = { perRadius: 0.28, most: 13 } as const;
const STACKED_ROW = { least: 24, perTextSize: 1.8, gap: 3 } as const;

function textSizeOf(hexRadius: number, layout: UnitButtonLayout): number {
  const small = layout === "stacked" ? SMALL_STACKED_TEXT_SIZE : SMALL_TEXT_SIZE;
  const sizes = [TEXT_SIZE, small].map(({ perRadius, most }) =>
    Math.min(most, hexRadius * perRadius),
  );
  return Math.max(...sizes);
}

export function unitButtonStyle(
  { x, y, hexRadius }: TilePlace,
  action: UnitMapButton["action"],
  layout: UnitButtonLayout,
): CSSProperties {
  const fontSize = textSizeOf(hexRadius, layout);
  const across = action === "scout" ? 0 : ACROSS[layout][action];
  const up = action === "scout" ? 0 : ABOVE_THE_MIDDLE;
  const { least, perTextSize, gap } = STACKED_ROW;
  const rowBelow = Math.max(least, fontSize * perTextSize) + gap;
  const down = action === "hunt" && layout === "stacked" ? rowBelow : 0;
  return {
    left: `calc(50% + ${String(x + hexRadius * across)}px)`,
    top: `calc(50% + ${String(y - hexRadius * up + down)}px)`,
    fontSize,
  };
}
