import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import type { MasterTarget } from "../shared/MasterTarget";
import { masteredBy } from "./masteredBy";
import type { Tribe } from "./Tribe";

function discoveredTechTargets(held: HeldCard): ReadonlyArray<MasterTarget> {
  return cardTechsOf(held.card)
    .filter(({ name }) => held.discovered.includes(name))
    .map(({ name }) => ({ kind: "tech", tech: name }));
}

function candidateTargets(tribe: Tribe): ReadonlyArray<MasterTarget> {
  return [
    ...[...tribe.cards, ...tribe.complete].flatMap(discoveredTechTargets),
    ...tribe.cards.map((held): MasterTarget => ({ kind: "card", card: held.card })),
    ...Array.from({ length: tribe.age }, (unused, index): MasterTarget => ({
      kind: "age",
      age: index + 1,
    })),
  ];
}

export function masterTargetsOf(tribe: Tribe): ReadonlyArray<MasterTarget> {
  return candidateTargets(tribe).filter((target) => masteredBy(tribe, target) !== undefined);
}
