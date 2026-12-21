import type { HexView } from "../shared/HexView";
import type { OwnView } from "../shared/OwnView";
import { domesticationBonusOf } from "./domesticationBonusOf";
import type { GameState } from "./GameState";
import { hasFoodTypeTech } from "./hasFoodTypeTech";
import { ownForageEffectOf } from "./ownForageEffectOf";
import { techEffectsOf } from "./techEffectsOf";
import type { Tribe } from "./Tribe";

const NO_TRIBE_VIEW: OwnView = { domesticationRange: 0, hexes: [] };

export function ownViewOf(
  state: GameState,
  viewer: Tribe | undefined,
  hexesInPlaceOrder: ReadonlyArray<HexView>,
): OwnView {
  if (viewer === undefined) {
    return NO_TRIBE_VIEW;
  }
  const effects = techEffectsOf(viewer);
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
  };
}
