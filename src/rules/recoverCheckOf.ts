import type { ActionCheck } from "../shared/ActionCheck";
import { checkOfAttempts } from "./checkOfAttempts";
import { connectedPlacesOf } from "./connectedPlacesOf";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { isUnlocked } from "./isUnlocked";
import { recoverCostOf } from "./recoverCostOf";
import { recoverHex } from "./recoverHex";
import type { Tribe } from "./Tribe";

export function recoverCheckOf(state: GameState, tribe: Tribe): ActionCheck {
  const by = tribe.seat;
  const price = recoverCostOf(tribe);
  return (
    firstRefusalOf([
      findTurnRejection(state, by),
      isUnlocked(tribe, "hex recovery") ? undefined : "not_unlocked",
    ]) ??
    checkOfAttempts(
      tribe,
      connectedPlacesOf(tribe).map((at) => ({
        result: recoverHex(state, { type: "recover", by, at }),
        price,
      })),
    )
  );
}
