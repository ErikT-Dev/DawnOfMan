import { hexCenter } from "./hexCenter.ts";
import type { HexGrid } from "./HexGrid.ts";
import type { HexPosition } from "./HexPosition.ts";

function hexPoints(x: number, y: number, radius: number): string {
  return [0, 1, 2, 3, 4, 5]
    .map((corner) => {
      const angle = (Math.PI / 180) * (60 * corner - 30);
      return `${(x + radius * Math.cos(angle)).toFixed(1)},${(y + radius * Math.sin(angle)).toFixed(1)}`;
    })
    .join(" ");
}

export function hexCell(
  position: HexPosition,
  grid: HexGrid,
  cellClass: string,
  label: string,
): string {
  const [x, y] = hexCenter(position, grid);
  const polygon = `<polygon points="${hexPoints(x, y, grid.size - 1)}" class="${cellClass}"/>`;
  if (label === "") {
    return polygon;
  }
  return `${polygon}<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" class="pn" text-anchor="middle">${label}</text>`;
}
