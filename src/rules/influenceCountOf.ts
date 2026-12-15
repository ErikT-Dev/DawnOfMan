import { countBonusOf } from "./countBonusOf";
import type { Tribe } from "./Tribe";

const UNITS_FOR_EXTRA_INFLUENCE = 6;

type CountedTribe = Pick<Tribe, "seat" | "units" | "strengthInEffect" | "upgrades" | "cards" | "complete" | "purchases">;

function isStrongest(tribe: CountedTribe, tribes: ReadonlyArray<CountedTribe>): boolean {
  return tribes
    .filter((other) => other.seat !== tribe.seat)
    .every((other) => tribe.strengthInEffect > other.strengthInEffect);
}

export function influenceCountOf(tribe: CountedTribe, tribes: ReadonlyArray<CountedTribe>): number {
  const extras = [
    tribe.units.some((unit) => unit.kind === "Warrior"),
    tribe.units.some((unit) => unit.kind === "Leader"),
    tribe.units.length >= UNITS_FOR_EXTRA_INFLUENCE,
    isStrongest(tribe, tribes),
  ];
  return (
    1 + extras.filter(Boolean).length + tribe.upgrades.Influence + countBonusOf(tribe, "influence_count")
  );
}
