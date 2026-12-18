import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import type { MasterTarget } from "../shared/MasterTarget";
import { isTechMasterable } from "./isTechMasterable";
import { masteredBy } from "./masteredBy";
import type { Tribe } from "./Tribe";

function discoveredTechs(held: HeldCard): ReadonlyArray<string> {
  return cardTechsOf(held.card)
    .filter(({ name }) => held.discovered.includes(name))
    .map(({ name }) => name);
}

function techTargets(tribe: Tribe): ReadonlyArray<MasterTarget> {
  const held = [...tribe.cards, ...tribe.complete];
  const masterable = held.flatMap((card) =>
    discoveredTechs(card).filter((tech) => isTechMasterable(card, tech)),
  );
  return held
    .flatMap(discoveredTechs)
    .filter((tech) => masterable.includes(tech))
    .map((tech) => ({ kind: "tech", tech }));
}

function cardAndAgeTargets(tribe: Tribe): ReadonlyArray<MasterTarget> {
  const targets = [
    ...tribe.cards.map((held): MasterTarget => ({ kind: "card", card: held.card })),
    ...Array.from({ length: tribe.age }, (unused, index): MasterTarget => ({
      kind: "age",
      age: index + 1,
    })),
  ];
  return targets.filter((target) => masteredBy(tribe, target) !== undefined);
}

export function masterTargetsOf(tribe: Tribe): ReadonlyArray<MasterTarget> {
  return [...techTargets(tribe), ...cardAndAgeTargets(tribe)];
}
