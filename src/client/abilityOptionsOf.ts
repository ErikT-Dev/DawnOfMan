import type { AbilityView } from "../shared/AbilityView";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { abilityPlacesOf } from "./abilityPlacesOf";

export function abilityOptionsOf(
  view: PlayerView,
  tribe: TribeView,
  ability: AbilityView,
): ReadonlyArray<string> {
  switch (ability.kind) {
    case "ability":
      return ability.choices;
    case "tap":
    case "settlement_hex":
      return abilityPlacesOf(tribe, ability);
    case "later_choice":
      return view.gatheringOptions;
    case "draw":
    case "purchase":
      return [];
  }
}
