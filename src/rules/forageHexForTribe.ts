import type { HexEffect } from "../shared/HexEffect";
import type { HexKey } from "../shared/HexKey";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { Result } from "../shared/Result";
import type { Seat } from "../shared/Seat";
import { applyHealthAtZero } from "./applyHealthAtZero";
import { changeTribe } from "./changeTribe";
import { forageEffectOf } from "./forageEffectOf";
import { gainHexEffects } from "./gainHexEffects";
import type { GameState } from "./GameState";
import { isHexForageable } from "./isHexForageable";
import { payHexCost } from "./payHexCost";
import { techForageGainsOf } from "./techForageGainsOf";
import type { Tribe } from "./Tribe";

function foragedTribe(
  tribe: Tribe,
  effect: HexEffect,
  techGains: ReadonlyArray<HexEffect>,
  makeRoom: Resource | undefined,
): Result<Tribe, ReasonCode> {
  const paidTribe = payHexCost(tribe, effect);
  if (!paidTribe.ok) {
    return paidTribe;
  }
  return gainHexEffects(paidTribe.value, [effect, ...techGains], makeRoom);
}

export function forageHexForTribe(
  state: GameState,
  seat: Seat,
  at: HexKey,
  makeRoom: Resource | undefined,
): Result<GameState, ReasonCode> {
  const hex = state.hexes.find((candidate) => candidate.at === at);
  if (hex === undefined || !isHexForageable(hex, state.events)) {
    return { ok: false, error: "cannot_forage" };
  }
  const foraged = changeTribe(state, seat, (tribe) =>
    foragedTribe(tribe, forageEffectOf(tribe, hex), techForageGainsOf(tribe, hex, state.hexes), makeRoom),
  );
  return foraged.ok ? { ok: true, value: applyHealthAtZero(foraged.value, seat) } : foraged;
}
