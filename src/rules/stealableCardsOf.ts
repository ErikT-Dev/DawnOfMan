import type { HeldCard } from "../shared/HeldCard";
import type { Tribe } from "./Tribe";

export function stealableCardsOf({ cards }: Pick<Tribe, "cards">): ReadonlyArray<HeldCard> {
  return cards.filter(({ discovered }) => discovered.length === 0);
}
