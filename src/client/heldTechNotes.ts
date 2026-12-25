import type { HeldCard } from "../shared/HeldCard";
import { cardText } from "./cardText";

function masteredText(held: HeldCard, tech: string): string | null {
  const masterings = held.mastered.filter((name) => name === tech).length;
  if (masterings === 0) {
    return null;
  }
  return masterings === 1 ? "mastered" : `mastered ${String(masterings)} times`;
}

export function heldTechNotes(held: HeldCard, tech: string): ReadonlyArray<string> {
  const chosen = held.chosen[tech];
  return [
    chosen === undefined ? null : `chose ${cardText(chosen)}`,
    masteredText(held, tech),
  ].filter((note) => note !== null);
}
