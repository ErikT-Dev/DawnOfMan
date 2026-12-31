import type { CSSProperties } from "react";
import type { TilePlace } from "./TilePlace";

const FROM_THE_MIDDLE = 0.62;
const SIZE = { perRadius: 0.357, least: 24 } as const;

export function warningMarkStyle({ x, y, hexRadius }: TilePlace): CSSProperties {
  const size = Math.max(SIZE.least, hexRadius * SIZE.perRadius);
  const offset = hexRadius * FROM_THE_MIDDLE;
  return {
    left: `calc(50% + ${String(x + offset)}px)`,
    top: `calc(50% + ${String(y - offset)}px)`,
    width: size,
    height: size,
  };
}
