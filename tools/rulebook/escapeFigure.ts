import { hexCell } from "./hexCell.ts";
import { hexCenter } from "./hexCenter.ts";
import type { HexGrid } from "./HexGrid.ts";

const GRID: HexGrid = { size: 26, left: 30, top: 34 };
const MARKS: Readonly<Record<string, readonly [string, string]>> = {
  "1,2": ["A", "atk"],
  "2,2": ["D", "def"],
  "3,2": ["1", "esc"],
  "4,2": ["2", "esc"],
};
const ARROW_HEAD =
  '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';

function arrow(): string {
  const [fromX, fromY] = hexCenter({ column: 1, row: 2 }, GRID);
  const [toX, toY] = hexCenter({ column: 4, row: 2 }, GRID);
  return `<line x1="${(fromX + 12).toFixed(1)}" y1="${(fromY + 16).toFixed(1)}" x2="${(toX + 2).toFixed(1)}" y2="${(toY + 16).toFixed(1)}" class="ar" marker-end="url(#ah)"/>`;
}

export function escapeFigure(): string {
  const cells: string[] = [];
  for (let row = 0; row < 5; row += 1) {
    for (let column = 0; column < 6; column += 1) {
      const [label, cellClass] = MARKS[`${column},${row}`] ?? ["", "hx"];
      cells.push(hexCell({ column, row }, GRID, cellClass, label));
    }
  }
  const width = Math.ceil(GRID.left + GRID.size * Math.sqrt(3) * 6.5);
  const height = Math.ceil(GRID.top + GRID.size * 1.5 * 4 + GRID.size + 4);
  return `<figure class="small"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="A Warrior attacks from hex A into hex D; the defender is pushed on in the same straight line, to hex 1 and then hex 2">${ARROW_HEAD}${cells.join("")}${arrow()}</svg><figcaption>A unit on A attacks D. The defender is pushed on in the same straight line, to 1 and then 2.</figcaption></figure>`;
}
