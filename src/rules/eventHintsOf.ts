import type { EventHints } from "../shared/EventHints";
import type { EventSpot } from "../shared/EventSpot";
import type { FreeMove } from "../shared/FreeMove";
import { NO_EVENT_HINTS } from "../shared/NO_EVENT_HINTS";
import type { TileChoices } from "../shared/TileChoices";
import type { GameState } from "./GameState";
import { hexForagedBy } from "./hexForagedBy";
import { isEasyGoingMove } from "./isEasyGoingMove";
import { isEventSpotHex } from "./isEventSpotHex";
import type { MapHex } from "./MapHex";
import { plentyExtraOf } from "./plentyExtraOf";
import type { Tribe } from "./Tribe";
import type { Unit } from "./Unit";
import { unitsInOrderOf } from "./unitsInOrderOf";

type PlacedUnit = { readonly unit: Unit; readonly hex: MapHex };

function unitsOnSpot(state: GameState, tribe: Tribe, spot: EventSpot): ReadonlyArray<PlacedUnit> {
  return unitsInOrderOf(tribe).flatMap((unit) =>
    state.hexes
      .filter((hex) => hex.at === unit.at && isEventSpotHex(state.events, spot, hex))
      .map((hex) => ({ unit, hex })),
  );
}

function freeMovesOf(
  state: GameState,
  tribe: Tribe,
  tileChoices: TileChoices,
): ReadonlyArray<FreeMove> {
  return unitsInOrderOf(tribe).flatMap((unit) =>
    tileChoices.units
      .filter((choices) => choices.unit === unit.at)
      .flatMap(({ move }) => move.map((to) => ({ from: unit.at, to })))
      .filter((move) => isEasyGoingMove(state, tribe, unit, move)),
  );
}

export function eventHintsOf(
  state: GameState,
  tribe: Tribe,
  tileChoices: TileChoices,
): EventHints {
  if (state.winners !== null || state.closedAt !== null) {
    return NO_EVENT_HINTS;
  }
  return {
    freeMoves: freeMovesOf(state, tribe, tileChoices),
    plentyExtras: unitsOnSpot(state, tribe, "Plenty").map(({ unit, hex }) =>
      plentyExtraOf(state, tribe, unit, hexForagedBy(tribe, hex)),
    ),
    onInhospitable: unitsOnSpot(state, tribe, "Inhospitable").map(({ unit }) => unit.at),
  };
}
