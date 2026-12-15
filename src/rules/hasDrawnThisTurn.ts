import { abilityOfTech } from "./abilityOfTech";
import type { Tribe } from "./Tribe";

export function hasDrawnThisTurn(tribe: Pick<Tribe, "cards" | "complete" | "abilitiesUsed">): boolean {
  return tribe.abilitiesUsed.some((tech) => abilityOfTech(tribe, tech)?.kind === "draw_card");
}
