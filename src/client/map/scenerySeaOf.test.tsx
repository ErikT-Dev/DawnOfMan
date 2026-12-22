import { describe, expect, it } from "vitest";
import type { HexView } from "../../shared/HexView";
import { scenerySeaOf } from "./scenerySeaOf";

const ONE_HEX: ReadonlyArray<HexView> = [{ kind: "face_down", at: "0,0" }];

describe("scenerySeaOf", () => {
  it("surrounds the island with two rings of sea outside its hexes", () => {
    const sea = scenerySeaOf(ONE_HEX);
    expect(sea).toHaveLength(18);
    expect(sea).not.toContain("0,0");
    expect(sea).toContain("2,0");
    expect(sea).toContain("1,1");
    expect(sea).not.toContain("3,0");
  });

  it("names every scenery hex once", () => {
    const sea = scenerySeaOf(ONE_HEX);
    expect(new Set(sea).size).toBe(sea.length);
  });
});
