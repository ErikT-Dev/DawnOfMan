import { cardTechsOf } from "../shared/cardTechsOf";
import { choiceOptionsOf } from "../shared/choiceOptionsOf";
import { masteringsOf } from "../shared/masteringsOf";

export function masteringsNeededFor(card: number): number {
  const masterings = cardTechsOf(card).reduce((total, tech) => {
    const options = choiceOptionsOf(tech.effect);
    const fewest =
      options.length === 0
        ? masteringsOf(tech, undefined)
        : Math.min(...options.map((option) => masteringsOf(tech, option)));
    return total + fewest;
  }, 0);
  return Math.max(1, masterings);
}
