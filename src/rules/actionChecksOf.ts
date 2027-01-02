import type { ActionChecks } from "../shared/ActionChecks";
import type { HexKey } from "../shared/HexKey";
import { NO_ACTION_CHECKS } from "../shared/NO_ACTION_CHECKS";
import type { TileChoices } from "../shared/TileChoices";
import { abilityChecksOf } from "./abilityChecksOf";
import { boardChecksOf } from "./boardChecksOf";
import { cardChecksOf } from "./cardChecksOf";
import { discoverCheckOf } from "./discoverCheckOf";
import { exhaustCheckOf } from "./exhaustCheckOf";
import { findTurnRejection } from "./findTurnRejection";
import { findUndoRejection } from "./findUndoRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import { masterCheckOf } from "./masterCheckOf";
import type { NamedTechEffect } from "./NamedTechEffect";
import { recoverCheckOf } from "./recoverCheckOf";
import { tradeChecksOf } from "./tradeChecksOf";
import { traditionChecksOf } from "./traditionChecksOf";
import type { Tribe } from "./Tribe";
import { unitChecksOf } from "./unitChecksOf";
import { unitsInOrderOf } from "./unitsInOrderOf";

export function actionChecksOf(
  state: GameState,
  tribe: Tribe,
  discovered: ReadonlyArray<HexKey>,
  tileChoices: TileChoices,
  named: ReadonlyArray<NamedTechEffect>,
): ActionChecks {
  if (state.winners !== null || state.closedAt !== null || hasTribeLeft(tribe)) {
    return NO_ACTION_CHECKS;
  }
  return {
    units: unitsInOrderOf(tribe).map((unit) =>
      unitChecksOf({ state, tribe, unit, discovered }, tileChoices),
    ),
    exhaust: exhaustCheckOf(state, tribe),
    recover: recoverCheckOf(state, tribe),
    endTurn: firstRefusalOf([findTurnRejection(state, tribe.seat)]) ?? { kind: "possible" },
    undo: firstRefusalOf([findUndoRejection(state, tribe.seat)]) ?? { kind: "possible" },
    ...cardChecksOf(state, tribe),
    discover: discoverCheckOf(state, tribe),
    master: masterCheckOf(state, tribe),
    ...traditionChecksOf(state, tribe),
    ...boardChecksOf(state, tribe),
    trades: tradeChecksOf(state, tribe),
    abilities: abilityChecksOf(state, tribe, named),
  };
}
