import type { CardTech } from "../shared/CardTech";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";

const ALL_TECHS = DISCOVERY_CARDS.flatMap(({ techs }) => techs);

const TECHS_BY_NAME: ReadonlyMap<string, CardTech> = new Map(
  ALL_TECHS.filter(
    (tech, index) => ALL_TECHS.findIndex(({ name }) => name === tech.name) === index,
  ).map((tech) => [tech.name, tech]),
);

export function techNamed(name: string): CardTech | undefined {
  return TECHS_BY_NAME.get(name);
}
