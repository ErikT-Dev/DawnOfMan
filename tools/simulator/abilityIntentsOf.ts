import type { AbilityCheck } from "../../src/shared/AbilityCheck.ts";
import type { AbilityView } from "../../src/shared/AbilityView.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";

function intentsOf(
  view: PlayerView,
  tribe: TribeView,
  ability: AbilityView,
): ReadonlyArray<GameIntent> {
  const { tech } = ability;
  const using = { type: "use_ability", tech } as const;
  switch (ability.kind) {
    case "ability":
      return [using, ...ability.choices.map((choice) => ({ ...using, choice }))];
    case "tap":
      return tribe.units.map(({ at }) => ({ ...using, unit: at }));
    case "settlement_hex":
      return tribe.settlements.map(({ at }) => ({ ...using, at }));
    case "draw":
      return [using];
    case "purchase":
      return [{ type: "pay", tech }];
    case "later_choice":
      return view.gatheringOptions.map((choice) => ({ type: "choose_later", tech, choice }));
  }
}

export function abilityIntentsOf(
  view: PlayerView,
  tribe: TribeView,
  { kind, tech }: AbilityCheck,
): ReadonlyArray<GameIntent> {
  return tribe.abilities
    .filter((ability) => ability.kind === kind && ability.tech === tech)
    .flatMap((ability) => intentsOf(view, tribe, ability));
}
