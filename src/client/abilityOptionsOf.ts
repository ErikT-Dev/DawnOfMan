import type { AbilityView } from "../shared/AbilityView";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";

export function abilityOptionsOf(
  view: PlayerView,
  tribe: TribeView,
  ability: AbilityView,
): ReadonlyArray<string> {
  switch (ability.kind) {
    case "ability":
      return ability.choices;
    case "tap":
      return tribe.units
        .filter((unit) => unit.kind === ability.unit && !unit.isTapped)
        .map((unit) => unit.at);
    case "later_choice":
      return view.gatheringOptions;
    case "settlement_hex":
      return tribe.settlements.map((settlement) => settlement.at);
    case "draw":
    case "purchase":
      return [];
  }
}
