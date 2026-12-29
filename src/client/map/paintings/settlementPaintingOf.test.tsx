import { BufferGeometry, MeshBasicMaterial } from "three";
import { expect, it } from "vitest";
import { SEATS } from "../../../shared/SEATS";
import { SETTLEMENT_LEVELS } from "../../../shared/SETTLEMENT_LEVELS";
import { MAP_PAINTINGS } from "./MAP_PAINTINGS";
import { settlementPaintingOf } from "./settlementPaintingOf";

const PAINTINGS = Object.fromEntries(
  MAP_PAINTINGS.map(({ name }) => [
    name,
    { geometry: new BufferGeometry(), material: new MeshBasicMaterial() },
  ]),
);

it("has a painting of its own for every settlement, village and city in every tribe's colour", () => {
  const chosen = SEATS.flatMap((seat) =>
    SETTLEMENT_LEVELS.map((level) => settlementPaintingOf(PAINTINGS, seat, { level, at: "0,0" })),
  );
  expect(chosen).not.toContain(null);
  expect(new Set(chosen).size).toBe(SEATS.length * SETTLEMENT_LEVELS.length);
});
