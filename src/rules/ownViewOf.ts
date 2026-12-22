import type { HexView } from "../shared/HexView";
import { NO_LEARNINGS } from "../shared/NO_LEARNINGS";
import type { OwnView } from "../shared/OwnView";
import { domesticationBonusOf } from "./domesticationBonusOf";
import type { GameState } from "./GameState";
import { hasFoodTypeTech } from "./hasFoodTypeTech";
import { learningsOf } from "./learningsOf";
import { namedTechEffectsOf } from "./namedTechEffectsOf";
import { ownForageEffectOf } from "./ownForageEffectOf";
import type { Tribe } from "./Tribe";

const NO_TRIBE_VIEW: OwnView = {
  domesticationRange: 0,
  hexes: [],
  learnings: NO_LEARNINGS,
};

export function ownViewOf(
  state: GameState,
  viewer: Tribe | undefined,
  hexesInPlaceOrder: ReadonlyArray<HexView>,
): OwnView {
  if (viewer === undefined) {
    return NO_TRIBE_VIEW;
  }
  const named = namedTechEffectsOf(viewer);
  const effects = named.map(({ effect }) => effect);
  const mapHexAt = new Map(state.hexes.map((hex) => [hex.at, hex]));
  return {
    domesticationRange: domesticationBonusOf(viewer).range,
    hexes: hexesInPlaceOrder.flatMap(({ kind, at }) => {
      const hex = mapHexAt.get(at);
      return kind === "face_up" && hex !== undefined
        ? [
            {
              at,
              effect: ownForageEffectOf(viewer, hex, state.hexes, effects),
              hasFoodTypeTech: hasFoodTypeTech(effects, hex),
            },
          ]
        : [];
    }),
    learnings: learningsOf(viewer, named),
  };
}
