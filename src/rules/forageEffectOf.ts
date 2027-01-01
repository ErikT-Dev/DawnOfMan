import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import { UPGRADE_KINDS } from "../shared/UPGRADE_KINDS";
import { hexEffectOf } from "./hexEffectOf";
import { HEX_EFFECTS } from "./HEX_EFFECTS";
import { isConnectedToLeader } from "./isConnectedToLeader";
import { isConnectedToSettlement } from "./isConnectedToSettlement";
import { LEADER_FOOD_BONUS } from "./LEADER_FOOD_BONUS";
import type { MapHex } from "./MapHex";
import { SETTLEMENT_FOOD_BONUS } from "./SETTLEMENT_FOOD_BONUS";
import { SETTLEMENT_LEVELS } from "../shared/SETTLEMENT_LEVELS";
import { sumOfHexEffects } from "./sumOfHexEffects";
import type { Tribe } from "./Tribe";
import { UPGRADE_COST_RISE } from "./UPGRADE_COST_RISE";

const PRINTED_EFFECTS: ReadonlyArray<HexEffect> = HEX_EFFECTS.map((printed) =>
  sumOfHexEffects([printed]),
);

function upgradeCostRise(tribe: Tribe, printed: HexEffect): number {
  const upgradesHeld = UPGRADE_KINDS.reduce(
    (total, kind) => ((printed[kind] ?? 0) > 0 ? total + tribe.upgrades[kind] : total),
    0,
  );
  return upgradesHeld * UPGRADE_COST_RISE;
}

function foodBonusOf(tribe: Tribe, hex: MapHex): number {
  if (hex.forage !== "Food") {
    return 0;
  }
  const leaderBonus = isConnectedToLeader(tribe, hex.at) ? LEADER_FOOD_BONUS : 0;
  const settlementBonus = isConnectedToSettlement(tribe, hex.at, SETTLEMENT_LEVELS)
    ? SETTLEMENT_FOOD_BONUS
    : 0;
  return leaderBonus + settlementBonus;
}

export function forageEffectOf(tribe: Tribe, hex: MapHex): HexEffect {
  const printed = hexEffectOf(hex.hex);
  const costRise = upgradeCostRise(tribe, printed);
  const foodBonus = foodBonusOf(tribe, hex);
  if (costRise === 0 && foodBonus === 0) {
    return PRINTED_EFFECTS[hex.hex - 1] ?? printed;
  }
  return Object.fromEntries(
    HEX_EFFECT_NAMES.flatMap((name): ReadonlyArray<readonly [HexEffectName, number]> => {
      const amount = printed[name];
      if (amount === undefined) {
        return [];
      }
      if (amount < 0) {
        return [[name, amount - costRise]];
      }
      return [[name, name === "Food" ? amount + foodBonus : amount]];
    }),
  );
}
