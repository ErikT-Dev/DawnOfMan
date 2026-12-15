import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import { masteringsOf } from "../shared/masteringsOf";
import type { MasterTarget } from "../shared/MasterTarget";
import type { TribeView } from "../shared/TribeView";

function techTargets(held: HeldCard): ReadonlyArray<MasterTarget> {
  return cardTechsOf(held.card)
    .filter(
      (tech) =>
        held.discovered.includes(tech.name) &&
        held.mastered.filter((name) => name === tech.name).length <
          masteringsOf(tech, held.chosen[tech.name]),
    )
    .map((tech) => ({ kind: "tech", tech: tech.name }));
}

function isCardToMaster(held: HeldCard): boolean {
  return cardTechsOf(held.card).every(
    (tech) =>
      held.discovered.includes(tech.name) && masteringsOf(tech, held.chosen[tech.name]) === 0,
  );
}

function ageTargets(tribe: TribeView): ReadonlyArray<MasterTarget> {
  return Array.from({ length: tribe.age }, (unused, index) => index + 1)
    .filter((age) => !tribe.masteredAges.includes(age))
    .map((age) => ({ kind: "age", age }));
}

export function masterTargetsOf(tribe: TribeView): ReadonlyArray<MasterTarget> {
  return [
    ...[...tribe.cards, ...tribe.complete].flatMap(techTargets),
    ...tribe.cards
      .filter(isCardToMaster)
      .map((held): MasterTarget => ({ kind: "card", card: held.card })),
    ...ageTargets(tribe),
  ];
}
