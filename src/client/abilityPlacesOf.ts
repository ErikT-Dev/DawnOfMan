import type { HexKey } from "../shared/HexKey";
import type { TribeView } from "../shared/TribeView";
import type { TileAction } from "./TileAction";

type AbilityOnATile = Extract<TileAction, { readonly type: "use_ability" }>["ability"];

export function abilityPlacesOf(tribe: TribeView, ability: AbilityOnATile): ReadonlyArray<HexKey> {
  return ability.kind === "settlement_hex"
    ? tribe.settlements.map(({ at }) => at)
    : tribe.units
        .filter(({ kind, isTapped }) => kind === ability.unit && !isTapped)
        .map(({ at }) => at);
}
