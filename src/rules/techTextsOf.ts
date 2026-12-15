import { cardTechsOf } from "../shared/cardTechsOf";
import { effectTextsOfTech } from "./effectTextsOfTech";
import type { TechText } from "./TechText";
import type { Tribe } from "./Tribe";

export function techTextsOf(tribe: Pick<Tribe, "cards" | "complete">): ReadonlyArray<TechText> {
  return [...tribe.cards, ...tribe.complete].flatMap((held) =>
    cardTechsOf(held.card).flatMap((tech) =>
      effectTextsOfTech(tech, held).map((text) => ({ tech: tech.name, text })),
    ),
  );
}
