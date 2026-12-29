import { describe, expect, it } from "vitest";
import { contrastBetween } from "../shared/contrastBetween";
import { hasEnoughIconContrast } from "../shared/hasEnoughIconContrast";
import { shownIconColours } from "./shownIconColours";

const PAIRS = 3000;
const COLOURS = 0x1000000;

function randomColours(count: number): ReadonlyArray<string> {
  let state = 20261229;
  return Array.from({ length: count }, () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const colour = Math.floor((state / 2 ** 32) * COLOURS);
    return `#${colour.toString(16).padStart(6, "0")}`;
  });
}

function randomPairs(): ReadonlyArray<{ readonly color: string; readonly background: string }> {
  const colours = randomColours(2 * PAIRS);
  return colours.flatMap((color, index) =>
    index % 2 === 0 ? [{ color, background: colours[index + 1] ?? color }] : [],
  );
}

describe("the shown colours of a player's icon", () => {
  it("are earthier than the chosen ones", () => {
    expect(shownIconColours({ color: "#f4e04a", background: "#7a1fa0" })).toEqual({
      color: "#e0cc61",
      background: "#6d2e7d",
    });
  });

  it("keep a contrast of 3 to 1 for every pair that may be chosen", () => {
    const chosen = randomPairs().filter(hasEnoughIconContrast);
    expect(chosen.length).toBeGreaterThan(PAIRS / 10);
    expect(chosen.filter((pair) => !hasEnoughIconContrast(shownIconColours(pair)))).toEqual([]);
  });

  it("are toned less when full toning would bring them too close together", () => {
    const pair = { color: "#ffffff", background: "#949494" };
    const shown = shownIconColours(pair);
    expect(contrastBetween(shown.color, shown.background)).toBeGreaterThanOrEqual(3);
    expect(shown.color).not.toBe("#f4ece1");
  });

  it("are the chosen ones for a pair that may not be chosen", () => {
    const pair = { color: "#336699", background: "#336699" };
    expect(shownIconColours(pair)).toEqual(pair);
  });
});
