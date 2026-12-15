import type { EffectRule } from "./EffectRule";
import { GAINS_PATTERN } from "./GAINS_PATTERN";
import { gainEffect } from "./gainEffect";
import { readAbility } from "./readAbility";
import { readGains } from "./readGains";

export const ACTION_EFFECT_RULES: ReadonlyArray<EffectRule> = [
  {
    pattern: String.raw`Ability: tap \[(Human|Warrior)\] ${GAINS_PATTERN}`,
    read: ([unit, gains]) =>
      unit === "Human" || unit === "Warrior"
        ? gainEffect(gains ?? "", (gain) => ({ kind: "tap_ability", unit, gain }))
        : undefined,
  },
  {
    pattern: "Ability: turn settlement hex into Birth this turn",
    read: () => [{ kind: "settlement_birth_ability" }],
  },
  {
    pattern: String.raw`Ability: (-\d+ \w+), Settlement (\+\d+ \w+) \(limit (\d+)\)`,
    read: ([cost, gain, limit]) => readAbility(`${cost ?? ""} ${gain ?? ""}`, limit ?? "", true),
  },
  {
    pattern: String.raw`Ability:? (.+) \(limit (\d+)\)`,
    read: ([body, limit]) => readAbility(body ?? "", limit ?? "", false),
  },
  {
    pattern: String.raw`Pay: ${GAINS_PATTERN} per turn`,
    read: ([gains]) => {
      const effect = readGains(gains ?? "");
      const [cost, gain] = Object.entries(effect ?? {});
      return cost === undefined || gain === undefined
        ? undefined
        : [
            {
              kind: "purchase",
              cost: Object.fromEntries([cost]),
              reward: { kind: "morning_gain", gain: Object.fromEntries([gain]) },
            },
          ];
    },
  },
  {
    pattern: String.raw`Pay: ${GAINS_PATTERN}, increase Influence count by (\d+)`,
    read: ([gains, amount]) =>
      gainEffect(gains ?? "", (cost) => ({
        kind: "purchase",
        cost,
        reward: { kind: "influence_count", amount: Number(amount) },
      })),
  },
  {
    pattern: String.raw`When no trade occurs you can draw a discovery card(?: and \+(\d+) craft)?`,
    read: ([craft]) => [{ kind: "draw_card", craft: Number(craft) }],
  },
];
