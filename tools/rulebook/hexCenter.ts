import type { HexGrid } from "./HexGrid.ts";
import type { HexPosition } from "./HexPosition.ts";

export function hexCenter(position: HexPosition, grid: HexGrid): readonly [number, number] {
  const shift = (position.row % 2) / 2;
  return [
    grid.left + grid.size * Math.sqrt(3) * (position.column + shift),
    grid.top + grid.size * 1.5 * position.row,
  ];
}
