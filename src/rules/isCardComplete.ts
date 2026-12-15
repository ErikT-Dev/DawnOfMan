import type { HeldCard } from "../shared/HeldCard";
import { cardTechsOf } from "../shared/cardTechsOf";
import { masteringsOf } from "../shared/masteringsOf";

export function isCardComplete(held: HeldCard): boolean {
  const techs = cardTechsOf(held.card);
  const masterTechs = techs.filter((tech) => masteringsOf(tech, held.chosen[tech.name]) > 0);
  return (
    techs.every(({ name }) => held.discovered.includes(name)) &&
    masterTechs.length > 0 &&
    masterTechs.every(({ name }) => held.mastered.includes(name))
  );
}
