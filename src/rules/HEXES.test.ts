import { describe, expect, it } from "vitest";
import { readYamlList } from "../../tools/rulebook/readYamlList.ts";
import { HEXES } from "./HEXES";
import { hexEffectOf } from "./hexEffectOf";

const FROM_DATA = readYamlList("harness/spec/data/hexes.yaml", "hexes");

function effectFromText(text: unknown): Readonly<Record<string, number>> {
  const parts = typeof text === "string" && text !== "" ? text.split(", ") : [];
  return Object.fromEntries(
    parts.map((part) => {
      const [amount = "", ...name] = part.split(" ");
      return [name.join(" "), Number(amount)];
    }),
  );
}

describe("HEXES", () => {
  it("holds the number, land type, forage type and extra type of every hex in the hex data", () => {
    const fromData = FROM_DATA.map((entry) => ({
      hex: entry["hex"],
      land: entry["land"],
      forage: entry["work"],
      extra: entry["extra"],
    }));
    expect(HEXES).toEqual(fromData);
  });

  it("holds what foraging every hex gives and costs in the hex data", () => {
    const fromData = FROM_DATA.map((entry) => effectFromText(entry["effect"]));
    expect(HEXES.map((data) => hexEffectOf(data.hex))).toEqual(fromData);
  });
});
