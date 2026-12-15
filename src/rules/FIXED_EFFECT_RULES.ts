import type { EffectRule } from "./EffectRule";
import { GAINS_PATTERN } from "./GAINS_PATTERN";
import { gainEffect } from "./gainEffect";
import { GATHERING_EFFECT } from "../shared/GATHERING_EFFECT";

export const FIXED_EFFECT_RULES: ReadonlyArray<EffectRule> = [
  {
    pattern: String.raw`One \[(Human|Warrior)\] can move second time for -(\d+) Action`,
    read: ([unit, action]) =>
      unit === "Human" || unit === "Warrior"
        ? [{ kind: "second_move", unit, action: Number(action) }]
        : undefined,
  },
  { pattern: String.raw`(\d+) free move`, read: ([amount]) => [{ kind: "free_move", amount: Number(amount) }] },
  { pattern: "Moving to and from settlement is free", read: () => [{ kind: "free_settlement_moves" }] },
  { pattern: String.raw`\[Leader\] second move is free`, read: () => [{ kind: "free_leader_second_move" }] },
  { pattern: "Waterbody is no longer impassable", read: () => [{ kind: "waterbody_passable" }] },
  {
    pattern: String.raw`Trade costs (\d+) Influence less`,
    read: ([amount]) => [{ kind: "trade_cost_less", amount: Number(amount) }],
  },
  {
    pattern: String.raw`(\d+) trades do not cost Influence`,
    read: ([count]) => [{ kind: "free_trades", count: Number(count) }],
  },
  {
    pattern: String.raw`Trade range \+(\d+)`,
    read: ([amount]) => [{ kind: "trade_range", amount: Number(amount) }],
  },
  { pattern: "All Waterbody count as trade range", read: () => [{ kind: "waterbody_trade_range" }] },
  { pattern: "Hex exhaustion costs 0 Opportunity", read: () => [{ kind: "free_exhaustion" }] },
  { pattern: "Hex recovery costs 0 Culture", read: () => [{ kind: "free_recovery" }] },
  {
    pattern: String.raw`Exhausting connected to settlement costs (\d+) Opportunity more`,
    read: ([amount]) => [{ kind: "settlement_exhaust_cost", amount: Number(amount) }],
  },
  { pattern: "While escaping you can choose direction", read: () => [{ kind: "escape_direction" }] },
  {
    pattern: String.raw`While escaping you can move extra hex and ${GAINS_PATTERN}`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "escape_extra_hex", gain })),
  },
  {
    pattern: String.raw`While you have no leader you receive ${GAINS_PATTERN} each turn`,
    read: ([gains]) => gainEffect(gains ?? "", (gain) => ({ kind: "no_leader_gain", gain })),
  },
  { pattern: GATHERING_EFFECT, read: () => [{ kind: "gathering" }] },
  {
    pattern: String.raw`Attacked enemy loses (\d+) Health more`,
    read: ([amount]) => [{ kind: "attacked_health_loss", amount: Number(amount) }],
  },
  {
    pattern: String.raw`Earn (\d+) extra experience from attack`,
    read: ([amount]) => [{ kind: "attack_experience", amount: Number(amount), isNearHomeTerrain: false }],
  },
  {
    pattern: String.raw`Earn (\d+) extra experience when connected to your home terrain`,
    read: ([amount]) => [{ kind: "attack_experience", amount: Number(amount), isNearHomeTerrain: true }],
  },
  {
    pattern: String.raw`Domestication range \+(\d+) and domestication costs (\d+) Production less`,
    read: ([range, less]) => [{ kind: "domestication", range: Number(range), productionLess: Number(less) }],
  },
];
