import { hexCell } from "./hexCell.ts";
import type { HexGrid } from "./HexGrid.ts";
import type { HexPosition } from "./HexPosition.ts";

type Axial = readonly [number, number];
type ExampleStart = {
  readonly players: number;
  readonly seats: ReadonlyArray<readonly [Axial, Axial]>;
};

const RADIUS = 5;
const GRID: HexGrid = { size: 20, left: 24, top: 26 };
const EXAMPLE_STARTS: ReadonlyArray<ExampleStart> = [
  {
    players: 2,
    seats: [
      [
        [-4, 0],
        [-2, 5],
      ],
      [
        [4, 0],
        [2, -5],
      ],
    ],
  },
  {
    players: 3,
    seats: [
      [
        [-4, 2],
        [0, -5],
      ],
      [
        [2, -4],
        [5, 0],
      ],
      [
        [2, 2],
        [-5, 5],
      ],
    ],
  },
  {
    players: 4,
    seats: [
      [
        [-4, 0],
        [-2, 5],
      ],
      [
        [-4, 3],
        [-1, -4],
      ],
      [
        [4, -3],
        [1, 4],
      ],
      [
        [4, 0],
        [2, -5],
      ],
    ],
  },
];

function distanceFromCentre([q, r]: Axial): number {
  return Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
}

function positionOf([q, r]: Axial): HexPosition {
  const row = r + RADIUS;
  return { column: q + (row - (row % 2)) / 2 + 3, row };
}

function islandCells(): string {
  const cells: string[] = [];
  for (let r = -RADIUS; r <= RADIUS; r += 1) {
    for (let q = -RADIUS; q <= RADIUS; q += 1) {
      const distance = distanceFromCentre([q, r]);
      if (distance <= RADIUS) {
        cells.push(hexCell(positionOf([q, r]), GRID, distance === 0 ? "d0" : "hx", ""));
      }
    }
  }
  return cells.join("");
}

function startGroup(example: ExampleStart, isShown: boolean): string {
  const cells = example.seats.flatMap((seat, index) =>
    seat.map((axial) => hexCell(positionOf(axial), GRID, `st p${index + 1}`, String(index + 1))),
  );
  return `<g class="sp" data-n="${example.players}"${isShown ? "" : " hidden"}>${cells.join("")}</g>`;
}

export function startFigure(): string {
  const shownPlayers = Math.max(...EXAMPLE_STARTS.map((example) => example.players));
  const width = Math.ceil(GRID.left + GRID.size * Math.sqrt(3) * (2 * RADIUS + 1.5));
  const height = Math.ceil(GRID.top + GRID.size * 1.5 * 2 * RADIUS + GRID.size + 6);
  const buttons = EXAMPLE_STARTS.map(
    (example) =>
      `<button class="chip" type="button" data-n="${example.players}" aria-pressed="${String(example.players === shownPlayers)}">${example.players} players</button>`,
  ).join("\n");
  const groups = EXAMPLE_STARTS.map((example) =>
    startGroup(example, example.players === shownPlayers),
  );
  const svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="An example island with its centre hex dark and each player's two start hexes numbered by player">${islandCells()}${groups.join("")}</svg>`;
  return `<figure>\n<div class="tools" role="group" aria-label="Show start hexes for">\n${buttons}\n</div>\n<div id="mapfig">${svg}</div>\n<figcaption>An example of fair start hexes. The dark hex is the island's centre. Each player's two start hexes, numbered by player in turn order, are 7 hexes apart, one 4 and one 5 hexes from the centre, and every player has the same distances to the others. The real island's outline is uneven; this one is drawn as a plain hexagon.</figcaption>\n</figure>`;
}
