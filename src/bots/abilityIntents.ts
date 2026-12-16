import type { AbilityView } from "../shared/AbilityView";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";

function intentsOfAbility(
  view: PlayerView,
  tribe: TribeView,
  ability: AbilityView,
): ReadonlyArray<GameIntent> {
  switch (ability.kind) {
    case "ability":
      if (ability.usesLeft < 1) {
        return [];
      }
      return ability.choices.length === 0
        ? [{ type: "use_ability", tech: ability.tech }]
        : ability.choices.map((choice) => ({ type: "use_ability", tech: ability.tech, choice }));
    case "tap":
      return tribe.units
        .filter((unit) => unit.kind === ability.unit && !unit.isTapped)
        .map((unit) => ({ type: "use_ability", tech: ability.tech, unit: unit.at }));
    case "draw":
      return ability.usesLeft < 1 ? [] : [{ type: "use_ability", tech: ability.tech }];
    case "purchase":
      return ability.usesLeft < 1 ? [] : [{ type: "pay", tech: ability.tech }];
    case "settlement_hex":
      return ability.usesLeft < 1
        ? []
        : tribe.settlements.map(({ at }) => ({ type: "use_ability", tech: ability.tech, at }));
    case "later_choice":
      return view.gatheringOptions.map((choice) => ({
        type: "choose_later",
        tech: ability.tech,
        choice,
      }));
  }
}

export function abilityIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  return tribe.abilities.flatMap((ability) => intentsOfAbility(view, tribe, ability));
}
