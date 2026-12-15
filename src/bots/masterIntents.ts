import { cardTechsOf } from "../shared/cardTechsOf";
import type { GameIntent } from "../shared/GameIntent";
import type { HeldCard } from "../shared/HeldCard";
import { masteringsOf } from "../shared/masteringsOf";
import type { TribeView } from "../shared/TribeView";

function techsToMaster(held: HeldCard): ReadonlyArray<GameIntent> {
  return cardTechsOf(held.card)
    .filter(
      (tech) =>
        held.discovered.includes(tech.name) &&
        held.mastered.filter((name) => name === tech.name).length <
          masteringsOf(tech, held.chosen[tech.name]),
    )
    .map((tech): GameIntent => ({ type: "master", target: { kind: "tech", tech: tech.name } }));
}

function isCardReadyToMaster(held: HeldCard): boolean {
  const techs = cardTechsOf(held.card);
  return (
    techs.every(({ name }) => held.discovered.includes(name)) &&
    techs.every((tech) => masteringsOf(tech, held.chosen[tech.name]) === 0)
  );
}

function agesToMaster(tribe: TribeView): ReadonlyArray<GameIntent> {
  return Array.from({ length: tribe.age }, (unused, index) => index + 1)
    .filter((age) => !tribe.masteredAges.includes(age))
    .map((age): GameIntent => ({ type: "master", target: { kind: "age", age } }));
}

export function masterIntents(tribe: TribeView): ReadonlyArray<GameIntent> {
  if (tribe.action < 1 || tribe.resources.Production < 1) {
    return [];
  }
  return [
    ...[...tribe.cards, ...tribe.complete].flatMap(techsToMaster),
    ...tribe.cards
      .filter(isCardReadyToMaster)
      .map((held): GameIntent => ({ type: "master", target: { kind: "card", card: held.card } })),
    ...agesToMaster(tribe),
  ];
}
