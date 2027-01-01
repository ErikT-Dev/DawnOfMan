import type { CardTech } from "../shared/CardTech";
import type { HeldCard } from "../shared/HeldCard";
import { cardText } from "./cardText";
import { heldTechNotes } from "./heldTechNotes";

export function heldTechText(held: HeldCard, tech: CardTech): string {
  const status = held.discovered.includes(tech.name)
    ? ["learned", ...heldTechNotes(held, tech.name)].join(", ")
    : "not learned";
  return `${tech.name}, ${status}: ${cardText(tech.effect)}`;
}
