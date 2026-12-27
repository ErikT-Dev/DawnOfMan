import { describe, expect, it } from "vitest";
import { viewWithMoves } from "../testing/viewWithMoves";
import { searchedTilesOf } from "./searchedTilesOf";

const { hexes } = viewWithMoves([]);

describe("the tiles a search marks", () => {
  it("lights up the matching tiles and darkens the other discovered ones", () => {
    const marked = searchedTilesOf(hexes, ["1,0"], []);
    expect(marked.filter(({ isFound }) => isFound)).toEqual([{ at: "1,0", isFound: true }]);
    expect(marked.map(({ at }) => at)).toEqual(
      hexes.filter(({ kind }) => kind === "face_up").map(({ at }) => at),
    );
  });

  it("never darkens a tile that can be chosen, and still lights it up when it matches", () => {
    const marked = searchedTilesOf(hexes, ["1,0"], ["1,0", "2,0"]);
    expect(marked.find(({ at }) => at === "1,0")).toEqual({ at: "1,0", isFound: true });
    expect(marked.some(({ at }) => at === "2,0")).toBe(false);
    expect(marked.some(({ isFound }) => !isFound)).toBe(true);
  });
});
