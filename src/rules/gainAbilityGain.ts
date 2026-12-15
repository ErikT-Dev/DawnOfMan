import type { HexEffect } from "../shared/HexEffect";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import { gainHexEffects } from "./gainHexEffects";
import type { Tribe } from "./Tribe";

export function gainAbilityGain(
  tribe: Tribe,
  gain: HexEffect,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  const { Action: action = 0, Influence: influence = 0, ...otherGains } = gain;
  const withPoints = { ...tribe, action: tribe.action + action, influence: tribe.influence + influence };
  return gainHexEffects(withPoints, [otherGains], makeRoom);
}
