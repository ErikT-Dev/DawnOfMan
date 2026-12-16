import type { Tradition } from "../shared/Tradition";

export const TRADITION_TEXTS: Readonly<Record<Tradition, string>> = {
  "Choose home terrain":
    "The land type of a hex your Human stands on becomes your home terrain: +1 Food for each Human move onto it",
  "Better storage": "Food limit +3",
  "More resources": "Resource limit +3",
  "Healthier life": "Health limit +2",
  "Trade range": "Trade range +1; raises the upkeep level by 1 more",
  "Free exhaustion": "Exhausting a hex costs no Opportunity",
  "Free recovery": "Recovering a hex costs no Culture",
};
