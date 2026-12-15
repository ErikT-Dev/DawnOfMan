import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { HexEffect } from "../shared/HexEffect";
import type { HexEffectName } from "../shared/HexEffectName";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import { RESOURCES } from "../shared/RESOURCES";
import type { Result } from "../shared/Result";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

function isTaken(name: HexEffectName, taken: ReadonlyArray<Resource>): boolean {
  return RESOURCES.every((resource) => resource !== name) || taken.some((resource) => resource === name);
}

function rewardTaken(reward: HexEffect, taken: ReadonlyArray<Resource>): HexEffect {
  return Object.fromEntries(
    HEX_EFFECT_NAMES.flatMap((name) => {
      const amount = reward[name] ?? 0;
      return amount > 0 && isTaken(name, taken) ? [[name, amount]] : [];
    }),
  );
}

export function tradeRewardsOf(
  tribe: Tribe,
  taken: ReadonlyArray<Resource>,
): Result<ReadonlyArray<HexEffect>, ReasonCode> {
  const rewards = techEffectsOf(tribe).flatMap((effect) =>
    effect.kind === "action_bonus" && effect.action === "Trade" ? [effect.gain] : [],
  );
  const offered = HEX_EFFECT_NAMES.filter((name) =>
    rewards.some((reward) => (reward[name] ?? 0) > 0),
  );
  const isEveryTakenOffered = taken.every((resource) => offered.includes(resource));
  if (!isEveryTakenOffered || new Set(taken).size < taken.length) {
    return { ok: false, error: "invalid_choice" };
  }
  return { ok: true, value: rewards.map((reward) => rewardTaken(reward, taken)) };
}
