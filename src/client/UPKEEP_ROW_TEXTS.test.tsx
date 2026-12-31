import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { UPKEEP_COSTS } from "../shared/UPKEEP_COSTS";
import { UPKEEP_PART_NAMES } from "../shared/UPKEEP_PART_NAMES";
import { UPKEEP_PER_PART } from "../shared/UPKEEP_PER_PART";
import { signedAmount } from "./signedAmount";
import { UPKEEP_ROW_TEXTS } from "./UPKEEP_ROW_TEXTS";

const SPEC = readFileSync("harness/spec/tribe.md", "utf8");

const RULE_LINES = [
  ["every unit beyond the first 2", "Each unit after the first 2"],
  ["every [Warrior] (on top of the unit)", "Each Warrior"],
  ["a [Leader] (on top of the unit)", "A Leader"],
  ["the first settlement", "The first settlement"],
  ["every further settlement", "Each further settlement"],
  ["a village", "Each village"],
  ["a city", "Each city"],
  ["every 4 Strength", "Every 4 Strength"],
  ["every tradition adopted", "Each tradition"],
  ["the tradition Trade range (on top of the tradition)", "The tradition Trade range, on top"],
  [
    "every age the tribe has moved forward from age 0, skipped ages included",
    "Each age moved forward",
  ],
  ["every domestication", "Domesticated animals", "Domesticated grains"],
  ["every spirit guidance", "Each spirit guidance"],
  ["the experience box 10, each time used", "Each time 10 experience is spent"],
  ['every discovery that says "Lower upkeep level by 1"', "Each discovery that lowers upkeep"],
] as const;

function tableOf(rule: string): ReadonlyArray<ReadonlyArray<string>> {
  const [, afterRule = ""] = SPEC.split(`- **${rule}** `);
  const [ownText = ""] = afterRule.split("\n- **");
  return ownText
    .split(/\r?\n/u)
    .filter((line) => line.trim().startsWith("|"))
    .slice(2)
    .map((line) => line.split("|").map((cell) => cell.trim()))
    .map((cells) => cells.slice(1, -1));
}

describe("the texts of the Upkeep window", () => {
  it("name every line of rule TB7.1 with the amount it counts for", () => {
    const shown = RULE_LINES.map(([rule, ...texts], index) => {
      const part = UPKEEP_PART_NAMES[index];
      const rows = UPKEEP_ROW_TEXTS.filter((row) => row.part === part);
      expect(rows.map(({ text }) => text)).toEqual(texts);
      const each = part === undefined ? 0 : UPKEEP_PER_PART[part];
      return [rule, signedAmount(each).replace("-", "−")];
    });
    expect(shown).toEqual(tableOf("TB7.1"));
  });

  it("have the points and costs of rule TB7.4", () => {
    expect(UPKEEP_COSTS.map(({ level, pays }) => [String(level), `-1 ${pays}`])).toEqual(
      tableOf("TB7.4").map(([level, adds]) => [level, adds]),
    );
  });
});
