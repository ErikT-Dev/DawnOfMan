import { expect, it } from "vitest";
import { readHexKey } from "../../readHexKey";
import { EVENT_RENDER_ORDERS } from "../events/EVENT_RENDER_ORDERS";
import { FOG_HEXES } from "../FOG_HEXES";
import { TILE_GLOW_RENDER_ORDER } from "../TILE_GLOW_RENDER_ORDER";
import { PAINTING_RENDER_ORDERS } from "./PAINTING_RENDER_ORDERS";
import { tileOrderOf } from "./tileOrderOf";

const FROM_BACK_TO_FRONT = [...FOG_HEXES].sort((one, other) => {
  const [oneColumn, oneRow] = readHexKey(one);
  const [otherColumn, otherRow] = readHexKey(other);
  return oneRow - otherRow || oneColumn - otherColumn;
});

it("draws the tiles row by row from the back, and each row from the left", () => {
  const orders = FROM_BACK_TO_FRONT.map(tileOrderOf);
  expect(orders.every((order, index) => index === 0 || order > (orders[index - 1] ?? 0))).toBe(
    true,
  );
});

it("draws all water before the shore, the shore before the lands, the lands before the fog and the fog before the settlements", () => {
  const { sea, shallows, shore, land, frontOfLand, fog, settlement } = PAINTING_RENDER_ORDERS;
  const orders = FOG_HEXES.map(tileOrderOf);
  const layers = [
    [sea, sea],
    [shallows, shallows],
    [shore, shore],
    [land, frontOfLand],
    [fog, fog],
    [settlement, settlement],
  ] as const;
  const ends = layers.map(([, last]) => last + Math.max(...orders));
  const starts = layers.map(([first]) => first + Math.min(...orders));
  expect(starts.slice(1).every((start, index) => start > (ends[index] ?? start))).toBe(true);
  expect(sea + Math.min(...orders)).toBeGreaterThan(0);
});

it("draws a tile's beach and what stands before it straight after the tile", () => {
  const { land, beach, frontOfLand } = PAINTING_RENDER_ORDERS;
  const nextTile = land + tileOrderOf("1,0") - tileOrderOf("0,0");
  expect([land, beach, frontOfLand, nextTile]).toEqual(
    [nextTile, frontOfLand, beach, land].sort((one, other) => one - other),
  );
});

it("draws settlements, pens and fields over an event's storm and under the outlines and the glow of a tile to choose", () => {
  const { settlement, domestication, flags, outline } = PAINTING_RENDER_ORDERS;
  const orders = FOG_HEXES.map(tileOrderOf);
  expect(settlement + Math.min(...orders)).toBeGreaterThan(EVENT_RENDER_ORDERS.stormClouds);
  expect(Math.max(...flags) + Math.max(...orders)).toBeLessThan(outline);
  expect(outline).toBeLessThan(TILE_GLOW_RENDER_ORDER);
  expect([settlement, domestication, ...flags]).toEqual(
    [...flags, domestication, settlement].sort((one, other) => one - other),
  );
});

it("draws a tile's pen or field and its flags before the next tile's settlement", () => {
  const { settlement, flags } = PAINTING_RENDER_ORDERS;
  const nextSettlement = settlement + tileOrderOf("1,0") - tileOrderOf("0,0");
  expect(Math.max(...flags)).toBeLessThan(nextSettlement);
});
