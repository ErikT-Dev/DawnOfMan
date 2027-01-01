import { isDeepStrictEqual } from "node:util";
import { describe, expect, it } from "vitest";
import { isSameData } from "./isSameData.ts";

const VALUES: ReadonlyArray<unknown> = [
  undefined,
  null,
  0,
  -0,
  Number.NaN,
  "0",
  false,
  [],
  {},
  [1, 2],
  [2, 1],
  [1, 2, 3],
  [undefined],
  { first: 1, second: { list: ["a", { deep: null }] } },
  { second: { list: ["a", { deep: null }] }, first: 1 },
  { first: 1, second: { list: ["a", { deep: 0 }] } },
  { first: 1, second: undefined },
  { first: 1, third: undefined },
  { first: 1 },
  { 0: 1, 1: 2 },
  new Map([["a", 1]]),
  new Map([["a", 2]]),
  new Set([1]),
  new Date(0),
  new Date(1),
  Object.create(null),
  { [Symbol.for("hidden")]: 1 },
];

describe("isSameData", () => {
  it("answers the same as the strict comparison of Node for every pair of values", () => {
    const different = VALUES.flatMap((first, row) =>
      VALUES.flatMap((second, column) =>
        isSameData(first, second) === isDeepStrictEqual(first, second)
          ? []
          : [`${String(row)} and ${String(column)}`],
      ),
    );
    expect(different).toEqual([]);
  });

  it("sees a change deep inside", () => {
    expect(isSameData({ hexes: [{ at: "0,0" }] }, { hexes: [{ at: "0,0" }] })).toBe(true);
    expect(isSameData({ hexes: [{ at: "0,0" }] }, { hexes: [{ at: "0,1" }] })).toBe(false);
  });
});
