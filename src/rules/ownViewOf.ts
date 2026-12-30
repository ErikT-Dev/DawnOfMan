import type { HexView } from "../shared/HexView";
import { NO_OWN_VIEW } from "../shared/NO_OWN_VIEW";
import type { OwnView } from "../shared/OwnView";
import { actionChecksOf } from "./actionChecksOf";
import { eventHintsOf } from "./eventHintsOf";
import { foodPricesOf } from "./foodPricesOf";
import type { GameState } from "./GameState";
import { hasFoodTypeTech } from "./hasFoodTypeTech";
import { learningsOf } from "./learningsOf";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import { ownForageEffectOf } from "./ownForageEffectOf";
import { ownPiecesOf } from "./ownPiecesOf";
import { payableBoardActionsOf } from "./payableBoardActionsOf";
import { scoutedHexCountOf } from "./scoutedHexCountOf";
import { scoutingViewOf } from "./scoutingViewOf";
import { stealPricesFor } from "./stealPricesFor";
import { tileBonusesOf } from "./tileBonusesOf";
import { tileChoicesOf } from "./tileChoicesOf";
import type { Tribe } from "./Tribe";

export function ownViewOf(
  state: GameState,
  viewer: Tribe | undefined,
  hexesInPlaceOrder: ReadonlyArray<HexView>,
): OwnView {
  if (viewer === undefined) {
    return NO_OWN_VIEW;
  }
  const named = namedTechEffectsOf(viewer);
  const effects = named.map(({ effect }) => effect);
  const mapHexAt = new Map(state.hexes.map((hex) => [hex.at, hex]));
  const discoveredHexes = hexesInPlaceOrder.flatMap(({ kind, at }) => {
    const hex = mapHexAt.get(at);
    return kind === "face_up" && hex !== undefined ? [hex] : [];
  });
  const discovered = discoveredHexes.map(({ at }) => at);
  const tileChoices = tileChoicesOf(state, viewer, discovered);
  return {
    hexes: discoveredHexes.map((hex) => ({
      at: hex.at,
      effect: ownForageEffectOf(viewer, hex, state.hexes, effects),
      hasFoodTypeTech: hasFoodTypeTech(effects, hex),
    })),
    pieces: ownPiecesOf(viewer),
    learnings: learningsOf(viewer, named),
    stealPrices: stealPricesFor(viewer.seat, state.tribes),
    foodPrices: foodPricesOf(state, viewer, named),
    boardActions: payableBoardActionsOf(viewer),
    tileBonuses: tileBonusesOf(viewer, named, discoveredHexes, state.hexes),
    tileChoices,
    actionChecks: actionChecksOf(state, viewer, discovered, tileChoices, named),
    eventHints: eventHintsOf(state, viewer, tileChoices),
    hexesPerScouting: scoutedHexCountOf(viewer),
    scouting: scoutingViewOf(state, viewer),
  };
}
