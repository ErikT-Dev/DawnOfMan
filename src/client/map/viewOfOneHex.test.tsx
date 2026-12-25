import { expect, it } from "vitest";
import { sampleView } from "../../hosts/testing/sampleView";
import { sampleTribe } from "../../shared/testing/sampleTribe";
import { viewOfOneHex } from "./viewOfOneHex";

it("keeps one hex and the pieces of every tribe on it", () => {
  const view = {
    ...sampleView(1),
    tribes: [
      sampleTribe(1, ["0,0", "1,0"], {
        settlements: [
          { at: "0,0", level: "village" },
          { at: "1,0", level: "city" },
        ],
      }),
      sampleTribe(2, ["1,0"], {
        domesticated: [
          { at: "0,0", kind: "grains" },
          { at: "1,0", kind: "animals" },
        ],
      }),
    ],
  };
  const { hexes, tribes } = viewOfOneHex(view, "0,0");
  expect(hexes.map(({ at }) => at)).toEqual(["0,0"]);
  expect(tribes.map(({ units }) => units.map(({ at }) => at))).toEqual([["0,0"], []]);
  expect(tribes.map(({ settlements }) => settlements)).toEqual([
    [{ at: "0,0", level: "village" }],
    [],
  ]);
  expect(tribes.map(({ domesticated }) => domesticated)).toEqual([
    [],
    [{ at: "0,0", kind: "grains" }],
  ]);
});
