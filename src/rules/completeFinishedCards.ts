import { completeCard } from "./completeCard";
import { isCardComplete } from "./isCardComplete";
import type { Tribe } from "./Tribe";

export function completeFinishedCards(tribe: Tribe): Tribe {
  return tribe.cards.filter(isCardComplete).reduce(completeCard, tribe);
}
