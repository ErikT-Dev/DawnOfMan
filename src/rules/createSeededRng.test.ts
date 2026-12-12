import { describe, expect, it } from "vitest";
import { createSeededRng } from "./createSeededRng";

function draw(seed: number, count: number): ReadonlyArray<number> {
  const rng = createSeededRng(seed);
  return Array.from({ length: count }, () => rng());
}

describe("createSeededRng", () => {
  it("draws the same numbers from the same seed", () => {
    expect(draw(42, 20)).toEqual(draw(42, 20));
  });

  it("draws different numbers from different seeds", () => {
    expect(draw(1, 5)).not.toEqual(draw(2, 5));
  });

  it("draws numbers from 0 up to but not including 1", () => {
    const numbers = draw(7, 1000);
    expect(numbers.every((value) => value >= 0 && value < 1)).toBe(true);
    expect(new Set(numbers).size).toBeGreaterThan(990);
  });
});
