import type { CardTech } from "./CardTech";
import { DISCOVERY_DECKS } from "./DISCOVERY_DECKS";

export function techNamed(name: string): CardTech | undefined {
  return DISCOVERY_DECKS.flat()
    .flatMap(({ techs }) => techs)
    .find((tech) => tech.name === name);
}
