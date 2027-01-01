import { cardReadingsOf } from "./cardReadingsOf";
import type { TechReading } from "./TechReading";
import type { Tribe } from "./Tribe";

export function techReadingsOf(
  tribe: Pick<Tribe, "cards" | "complete">,
): ReadonlyArray<TechReading> {
  return cardReadingsOf(tribe).flatMap(({ readings }) => readings);
}
