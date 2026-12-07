import { hexCell } from "./hexCell.ts";
import type { HexGrid } from "./HexGrid.ts";
import type { HexPosition } from "./HexPosition.ts";

const GRID: HexGrid = { size: 26, left: 30, top: 34 };
const MIDDLE: HexPosition = { column: 3, row: 3 };
const DISTANCE_CLASSES = ["d0", "d1", "d2", "hx"] as const;

function cubeOf(position: HexPosition): readonly [number, number, number] {
  const x = position.column - (position.row - (position.row % 2)) / 2;
  return [x, -x - position.row, position.row];
}

function distanceBetween(from: HexPosition, to: HexPosition): number {
  const [ax, ay, az] = cubeOf(from);
  const [bx, by, bz] = cubeOf(to);
  return Math.max(Math.abs(ax - bx), Math.abs(ay - by), Math.abs(az - bz));
}

export function rangeFigure(): string {
  const cells: string[] = [];
  for (let row = 0; row < 7; row += 1) {
    for (let column = 0; column < 7; column += 1) {
      const distance = distanceBetween({ column, row }, MIDDLE);
      const cellClass = DISTANCE_CLASSES[distance];
      if (cellClass !== undefined) {
        const label = distance <= 2 ? String(distance) : "";
        cells.push(hexCell({ column, row }, GRID, cellClass, label));
      }
    }
  }
  const width = Math.ceil(GRID.left + GRID.size * Math.sqrt(3) * 7.5);
  const height = Math.ceil(GRID.top + GRID.size * 1.5 * 6 + GRID.size + 4);
  return `<figure class="small"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="A hex and its surroundings: the 6 hexes touching it are at distance 1 and are connected to it; the next ring is at distance 2">${cells.join("")}</svg><figcaption>The dark hex and its 6 neighbours (distance 1) are connected to each other. The next ring is distance 2: a trade partner there is in reach with trade range +1.</figcaption></figure>`;
}
