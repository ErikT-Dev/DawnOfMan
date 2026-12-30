import type { ActionChecks } from "../shared/ActionChecks";
import type { HexKey } from "../shared/HexKey";
import { NO_ACTION_CHECKS } from "../shared/NO_ACTION_CHECKS";
import type { TileChoices } from "../shared/TileChoices";
import { exhaustCheckOf } from "./exhaustCheckOf";
import type { GameState } from "./GameState";
import { hasTribeLeft } from "./hasTribeLeft";
import { recoverCheckOf } from "./recoverCheckOf";
import type { Tribe } from "./Tribe";
import { unitChecksOf } from "./unitChecksOf";

export function actionChecksOf(
  state: GameState,
  tribe: Tribe,
  discovered: ReadonlyArray<HexKey>,
  tileChoices: TileChoices,
): ActionChecks {
  if (state.winners !== null || state.closedAt !== null || hasTribeLeft(tribe)) {
    return NO_ACTION_CHECKS;
  }
  return {
    units: tribe.units.map((unit) => unitChecksOf({ state, tribe, unit, discovered }, tileChoices)),
    exhaust: exhaustCheckOf(state, tribe),
    recover: recoverCheckOf(state, tribe),
  };
}
