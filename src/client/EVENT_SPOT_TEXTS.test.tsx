import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { EVENT_SPOT_NAMES } from "../shared/EVENT_SPOT_NAMES";
import { EVENT_NOTES } from "./EVENT_NOTES";
import { EVENT_SPOT_TEXTS } from "./EVENT_SPOT_TEXTS";

type RulePart = readonly [rule: string, shown: string];

const RULE_PARTS = {
  Inhospitable: [
    ["Spot 1, Inhospitable: no unit can enter an Inhospitable hex,", "No unit can move onto"],
    [
      "and no one forages or hunts on it, not even a unit already standing there or a city (W1.6).",
      "Nobody can forage or hunt on them, not even a unit already there or a city.",
    ],
    [
      "At the end of their turn a player loses 2 Health for every unit of theirs standing on one (T5.7).",
      "At the end of your turn you lose 2 Health for each of your units there.",
    ],
  ],
  "Easy going": [
    [
      "Spot 2, Easy going: the first time in a player's turn that one of their [Human] moves onto or off an Easy going hex, that move costs no Action and does not use up its move.",
      "Once each turn, the first time a Human of yours moves onto or off one of these tiles, that move is free: it costs no Action and does not use up its move.",
    ],
    [
      "At the end of their turn, if at least one of their units stands on such a hex, they gain +1 Food (T5.7).",
      "If at least one of your units is there at the end of your turn, you gain 1 Food.",
    ],
    ["Their [Human] on such a hex have trade range +1.", "Your Humans there have trade range +1."],
  ],
  Plenty: [
    [
      "Spot 3, Plenty: foraging a Plenty hex gives 1 more of its forage type.",
      "Foraging one of these tiles gives 1 more of what it gives.",
    ],
    [
      "A Birth, Experimenting, Production, Influence, Strength or Action hex instead gives 1 Food, Health, Opportunity or Culture of the player's choice.",
      "On tiles that give Birth, Experimenting, Production, Influence, Strength or Action, the extra is 1 Food, Health, Opportunity or Culture, as you choose.",
    ],
    ["Hunting on a Plenty hex gives +1 Food.", "Hunting there gives 1 Food more."],
  ],
} as const satisfies Readonly<Record<string, ReadonlyArray<RulePart>>>;

const SPEC = readFileSync("harness/spec/events.md", "utf8");

function ruleText(id: string): string {
  const [, afterId = ""] = SPEC.split(`- **${id}** `);
  const [rule = ""] = afterId.split(/\r?\n(?:- \*\*|\r?\n)/u);
  return rule.replaceAll(/\s+/gu, " ").trim();
}

describe("EVENT_SPOT_TEXTS", () => {
  it.each(EVENT_SPOT_NAMES.map((spot, index) => [spot, `E1.${String(index + 4)}`] as const))(
    "says every part of what %s does, in the order of rule %s",
    (spot, rule) => {
      const parts: ReadonlyArray<RulePart> = RULE_PARTS[spot];
      expect(parts.map(([part]) => part).join(" ")).toBe(ruleText(rule));
      expect(EVENT_SPOT_TEXTS[spot]).toHaveLength(parts.length);
      for (const [index, [, shown]] of parts.entries()) {
        expect(EVENT_SPOT_TEXTS[spot][index]).toContain(shown);
      }
    },
  );

  it("says when the events change and which one counts, as rules E1.3 and E1.7 do", () => {
    const [change, order] = EVENT_NOTES;
    expect(ruleText("E1.3")).toMatch(/^At the start of every winter round the 3 cards/u);
    expect(change).toBe("The events change at the start of every winter round.");
    expect(ruleText("E1.7")).toContain(
      "Inhospitable before Easy going, and Easy going before Plenty.",
    );
    expect(order).toContain(
      `only the first one happens there: ${EVENT_SPOT_NAMES.join(", then ")}.`,
    );
  });
});
