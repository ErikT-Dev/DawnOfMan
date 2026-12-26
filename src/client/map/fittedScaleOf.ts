import type { HexKey } from "../../shared/HexKey";
import { spanOfHexes } from "./spanOfHexes";
import type { ScreenSize } from "./ScreenSize";

export function fittedScaleOf(
  hexes: ReadonlyArray<HexKey>,
  margin: number,
  tilt: number,
  { width, height }: ScreenSize,
): number {
  const { across, down } = spanOfHexes(hexes);
  return Math.min(
    width / (across.size + 2 * margin),
    height / ((down.size + 2 * margin) * Math.cos(tilt)),
  );
}
