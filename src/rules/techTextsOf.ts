import { techReadingsOf } from "./techReadingsOf";
import type { TechText } from "./TechText";
import type { Tribe } from "./Tribe";

export function techTextsOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<TechText> {
  return techReadingsOf(tribe).map(({ tech, text }) => ({ tech, text }));
}
