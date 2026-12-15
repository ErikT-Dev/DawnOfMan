import type { CardTech } from "../shared/CardTech";
import { DISCOVERY_DECKS } from "../shared/DISCOVERY_DECKS";

export function techNamed(name: string): CardTech | undefined {
  return DISCOVERY_DECKS.flat()
    .flatMap(({ techs }) => techs)
    .find((tech) => tech.name === name);
}
