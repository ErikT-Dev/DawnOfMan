import { BufferGeometry, MeshBasicMaterial } from "three";
import { expect, it } from "vitest";
import { SEATS } from "../../../shared/SEATS";
import { UNIT_KINDS } from "../../../shared/UNIT_KINDS";
import type { UnitView } from "../../../shared/UnitView";
import { MAP_PAINTINGS } from "./MAP_PAINTINGS";
import { unitPaintingOf } from "./unitPaintingOf";

const PAINTINGS = Object.fromEntries(
  MAP_PAINTINGS.map(({ name }) => [
    name,
    { geometry: new BufferGeometry(), material: new MeshBasicMaterial() },
  ]),
);

const EVERY_UNIT = UNIT_KINDS.flatMap((kind) =>
  [false, true].map((isTapped): UnitView => ({
    kind,
    at: "0,0",
    movesUsed: 0,
    isTapped,
    isNew: false,
  })),
);

it("has a painting of its own for every unit, standing and tapped, in every tribe's colour", () => {
  const chosen = SEATS.flatMap((seat) =>
    EVERY_UNIT.map((unit) => unitPaintingOf(PAINTINGS, seat, unit)),
  );
  expect(chosen).not.toContain(null);
  expect(new Set(chosen).size).toBe(SEATS.length * EVERY_UNIT.length);
});

it("has no painting while the paintings are loading", () => {
  expect(EVERY_UNIT.map((unit) => unitPaintingOf(null, 1, unit))).toEqual(
    EVERY_UNIT.map(() => null),
  );
});
