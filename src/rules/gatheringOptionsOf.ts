import { FOOD_TYPES } from "./FOOD_TYPES";
import { techNamed } from "./techNamed";
import { techTextsOf } from "./techTextsOf";
import type { Tribe } from "./Tribe";

const FOOD_TYPE_BONUS = new RegExp(`^(?:${FOOD_TYPES.join("|")}) \\+1 Food$`, "u");

type GatheringTribe = Pick<Tribe, "seat" | "cards" | "complete">;

export function gatheringOptionsOf(
  tribe: GatheringTribe,
  tribes: ReadonlyArray<GatheringTribe>,
): ReadonlyArray<string> {
  const ownTexts = techTextsOf(tribe).map(({ text }) => text);
  return tribes
    .filter((other) => other.seat !== tribe.seat)
    .flatMap(techTextsOf)
    .filter(
      ({ tech, text }) =>
        FOOD_TYPE_BONUS.test(text) && techNamed(tech)?.effect === text && !ownTexts.includes(text),
    )
    .map(({ tech }) => tech);
}
