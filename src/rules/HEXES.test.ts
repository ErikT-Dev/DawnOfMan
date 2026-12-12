import { describe, expect, it } from "vitest";
import { readYamlList } from "../../tools/rulebook/readYamlList.ts";
import { HEXES } from "./HEXES";

describe("HEXES", () => {
  it("holds the number, land type and forage type of every hex in the hex data", () => {
    const fromData = readYamlList("harness/spec/data/hexes.yaml", "hexes").map((entry) => ({
      hex: entry["hex"],
      land: entry["land"],
      forage: entry["work"],
    }));
    expect(HEXES).toEqual(fromData);
  });
});
