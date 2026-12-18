import { countBonusOf } from "./countBonusOf";
import { hasBothDomestications } from "./hasBothDomestications";
import type { Tribe } from "./Tribe";

const UNITS_FOR_EXTRA_INFLUENCE = 6;

type CountedTribe = Pick<
  Tribe,
  "seat" | "units" | "strengthInEffect" | "upgrades" | "cards" | "complete" | "purchases" | "settlements" | "domesticated"
>;

function isStrongest(tribe: CountedTribe, tribes: ReadonlyArray<CountedTribe>): boolean {
  return tribes
    .filter((other) => other.seat !== tribe.seat)
    .every((other) => tribe.strengthInEffect > other.strengthInEffect);
}

export function influenceCountOf(tribe: CountedTribe, tribes: ReadonlyArray<CountedTribe>): number {
  const extras = [
    tribe.units.some((unit) => unit.kind === "Warrior"),
    tribe.units.some((unit) => unit.kind === "Leader"),
    tribe.settlements.length > 0,
    tribe.settlements.some((settlement) => settlement.level === "village"),
    tribe.settlements.some((settlement) => settlement.level === "city"),
    tribe.units.length >= UNITS_FOR_EXTRA_INFLUENCE,
    hasBothDomestications(tribe),
    isStrongest(tribe, tribes),
  ];
  return (
    1 + extras.filter(Boolean).length + tribe.upgrades.Influence + countBonusOf(tribe, "influence_count")
  );
}
