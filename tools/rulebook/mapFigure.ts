import { hexCell } from "./hexCell.ts";
import { hexCenter } from "./hexCenter.ts";
import type { HexGrid } from "./HexGrid.ts";
import type { StartLayout } from "./StartLayout.ts";

const COLUMNS = 12;
const ROWS = 7;
const GRID: HexGrid = { size: 22, left: 46, top: 50 };

function gridCells(): string {
  const cells: string[] = [];
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      cells.push(hexCell({ column, row }, GRID, "hx", ""));
    }
  }
  return cells.join("");
}

function gridLabels(): string {
  const columnLabels = Array.from({ length: COLUMNS }, (slot, column) => {
    const [x] = hexCenter({ column, row: 0 }, GRID);
    return `<text x="${x.toFixed(1)}" y="${GRID.top - GRID.size - 8}" class="lb" text-anchor="middle">${column + 1}</text>`;
  });
  const rowLabels = Array.from({ length: ROWS }, (slot, row) => {
    const [, y] = hexCenter({ column: 0, row }, GRID);
    return `<text x="14" y="${(y + 4).toFixed(1)}" class="lb" text-anchor="middle">${row + 1}</text>`;
  });
  return [...columnLabels, ...rowLabels].join("");
}

function layoutGroup(layout: StartLayout, isShown: boolean): string {
  const cells = layout.seats.flatMap((seat, index) =>
    seat.map((position) => hexCell(position, GRID, `st p${index + 1}`, String(index + 1))),
  );
  return `<g class="sp" data-n="${layout.players}"${isShown ? "" : " hidden"}>${cells.join("")}</g>`;
}

export function mapFigure(layouts: ReadonlyArray<StartLayout>): string {
  const shownPlayers = Math.max(...layouts.map((layout) => layout.players));
  const width = Math.ceil(GRID.left + GRID.size * Math.sqrt(3) * (COLUMNS + 0.5) + 4);
  const height = Math.ceil(GRID.top + GRID.size * 1.5 * (ROWS - 1) + GRID.size + 8);
  const buttons = layouts
    .map(
      (layout) =>
        `<button class="chip" type="button" data-n="${layout.players}" aria-pressed="${String(layout.players === shownPlayers)}">${layout.players} players</button>`,
    )
    .join("\n");
  const groups = layouts.map((layout) => layoutGroup(layout, layout.players === shownPlayers));
  const svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="The map: ${COLUMNS} columns by ${ROWS} rows of hexes, rows 2, 4 and 6 shifted half a hex to the right, with each player's two start hexes marked">${gridCells()}${gridLabels()}${groups.join("")}</svg>`;
  return `<figure>\n<div class="tools" role="group" aria-label="Show start hexes for">\n${buttons}\n</div>\n<div id="mapfig">${svg}</div>\n<figcaption>The map, ${COLUMNS} columns by ${ROWS} rows. Coloured hexes are the start hexes, numbered by player in turn order.</figcaption>\n</figure>`;
}
