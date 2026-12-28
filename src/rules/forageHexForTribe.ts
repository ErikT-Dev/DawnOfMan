import type { HexEffect } from "../shared/HexEffect";
import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import { changeTribe } from "./changeTribe";
import type { ForageChoices } from "./ForageChoices";
import { forageEffectOf } from "./forageEffectOf";
import { gainHexEffects } from "./gainHexEffects";
import type { GameState } from "./GameState";
import { hexForagedBy } from "./hexForagedBy";
import { isHexForageable } from "./isHexForageable";
import type { MissingFoodRule } from "./MissingFoodRule";
import { payHexCost } from "./payHexCost";
import { plentyGainOf } from "./plentyGainOf";
import { techForageGainsOf } from "./techForageGainsOf";
import type { Tribe } from "./Tribe";

function foragedTribe(
  tribe: Tribe,
  effect: HexEffect,
  otherGains: ReadonlyArray<HexEffect>,
  choices: ForageChoices,
  missingFoodRule: MissingFoodRule,
): Result<Tribe, ReasonCode> {
  const paidTribe = payHexCost(tribe, effect, missingFoodRule);
  if (!paidTribe.ok) {
    return paidTribe;
  }
  return gainHexEffects(paidTribe.value, [effect, ...otherGains], choices.makeRoom);
}

export function forageHexForTribe(
  state: GameState,
  seat: Seat,
  at: HexKey,
  choices: ForageChoices,
  missingFoodRule: MissingFoodRule,
): Result<GameState, ReasonCode> {
  const mapHex = state.hexes.find((candidate) => candidate.at === at);
  const foraging = state.tribes.find((tribe) => tribe.seat === seat);
  const hex =
    mapHex === undefined || foraging === undefined ? undefined : hexForagedBy(foraging, mapHex);
  if (hex === undefined || !isHexForageable(hex, state.events)) {
    return { ok: false, error: "cannot_forage" };
  }
  const plentyGain = plentyGainOf(state.events, hex, choices.choice);
  if (!plentyGain.ok) {
    return plentyGain;
  }
  return changeTribe(state, seat, (tribe) =>
    foragedTribe(
      tribe,
      forageEffectOf(tribe, hex),
      [...techForageGainsOf(tribe, hex, state.hexes), plentyGain.value],
      choices,
      missingFoodRule,
    ),
  );
}
