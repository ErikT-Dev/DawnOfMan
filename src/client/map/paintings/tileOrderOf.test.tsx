import { expect, it } from "vitest";
import { readHexKey } from "../../readHexKey";
import { FOG_HEXES } from "../FOG_HEXES";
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

it("draws every land before every settlement", () => {
  const { land, settlement } = PAINTING_RENDER_ORDERS;
  const orders = FOG_HEXES.map(tileOrderOf);
  expect(land + Math.max(...orders)).toBeLessThan(settlement + Math.min(...orders));
});
