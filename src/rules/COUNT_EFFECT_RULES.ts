import { countConditionOf } from "./countConditionOf";
import type { EffectRule } from "./EffectRule";

export const COUNT_EFFECT_RULES: ReadonlyArray<EffectRule> = [
  {
    pattern: String.raw`Can hold (\d+) discovery card more`,
    read: ([amount]) => [{ kind: "holding_places", amount: Number(amount) }],
  },
  {
    pattern: String.raw`Increase Food limit by (\d+)`,
    read: ([amount]) => [{ kind: "food_limit", amount: Number(amount) }],
  },
  {
    pattern: String.raw`Increase resource limit by (\d+)`,
    read: ([amount]) => [{ kind: "resource_limit", amount: Number(amount) }],
  },
  {
    pattern: String.raw`Lower upkeep level by (\d+)`,
    read: ([amount]) => [{ kind: "lower_upkeep_level", amount: Number(amount) }],
  },
  {
    pattern: String.raw`Increase (Action|Influence) count by (\d+)(?: once you have (.+))?`,
    read: ([count, amount, condition]) => {
      const parsed = countConditionOf(condition ?? "");
      if (parsed === undefined) {
        return undefined;
      }
      const kind = count?.toLowerCase() === "action" ? "action_count" : "influence_count";
      return [{ kind, amount: Number(amount), condition: parsed }];
    },
  },
  {
    pattern: String.raw`\+(\d+) Strength`,
    read: ([amount]) => [{ kind: "strength", amount: Number(amount) }],
  },
  {
    pattern: String.raw`\[Human\] \+(\d+) Strength`,
    read: ([amount]) => [{ kind: "combat_bonus", units: "Human", amount: Number(amount) }],
  },
  {
    pattern: String.raw`\[Leader\] and all \[Human\] connected to \[Leader\] \+(\d+) Strength`,
    read: ([amount]) => [
      { kind: "combat_bonus", units: "Leader and connected Human", amount: Number(amount) },
    ],
  },
  {
    pattern: String.raw`Hexes connected to settlement \+(\d+) Strength`,
    read: ([amount]) => [
      { kind: "combat_bonus", units: "connected to settlement", amount: Number(amount) },
    ],
  },
];
