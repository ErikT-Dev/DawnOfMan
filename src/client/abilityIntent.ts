import type { AbilityView } from "../shared/AbilityView";
import type { GameIntent } from "../shared/GameIntent";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";

export function abilityIntent(
  tribe: TribeView,
  ability: AbilityView,
  picked: string | null,
  makeRoom: Resource | null,
): GameIntent {
  const room = makeRoom === null ? {} : { makeRoom };
  switch (ability.kind) {
    case "ability":
      return {
        type: "use_ability",
        tech: ability.tech,
        ...(picked === null ? {} : { choice: picked }),
        ...room,
      };
    case "tap": {
      const unit = tribe.units.find((candidate) => candidate.at === picked);
      return {
        type: "use_ability",
        tech: ability.tech,
        ...(unit === undefined ? {} : { unit: unit.at }),
        ...room,
      };
    }
    case "draw":
      return { type: "use_ability", tech: ability.tech, ...room };
    case "purchase":
      return { type: "pay", tech: ability.tech };
    case "settlement_hex": {
      const settlement = tribe.settlements.find((candidate) => candidate.at === picked);
      return {
        type: "use_ability",
        tech: ability.tech,
        ...(settlement === undefined ? {} : { at: settlement.at }),
      };
    }
    case "later_choice":
      return { type: "choose_later", tech: ability.tech, choice: picked ?? "" };
  }
}
