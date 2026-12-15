import type { CardTech } from "../shared/CardTech";
import type { HeldCard } from "../shared/HeldCard";

function masteredText(held: HeldCard, tech: CardTech): string | null {
  const masterings = held.mastered.filter((name) => name === tech.name).length;
  if (masterings === 0) {
    return null;
  }
  return masterings === 1 ? "mastered" : `mastered ${String(masterings)} times`;
}

function statusOf(held: HeldCard, tech: CardTech): string {
  if (!held.discovered.includes(tech.name)) {
    return "not discovered";
  }
  const chosen = held.chosen[tech.name];
  return ["discovered", chosen === undefined ? null : `chose ${chosen}`, masteredText(held, tech)]
    .filter((part) => part !== null)
    .join(", ");
}

export function heldTechText(held: HeldCard, tech: CardTech): string {
  return `${tech.name}, ${statusOf(held, tech)}: ${tech.effect}`;
}
