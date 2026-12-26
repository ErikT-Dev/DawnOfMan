import { NO_LEARNINGS } from "./NO_LEARNINGS";
import { NO_TILE_CHOICES } from "./NO_TILE_CHOICES";
import type { OwnView } from "./OwnView";

export const NO_OWN_VIEW: OwnView = {
  domesticationRange: 0,
  hexes: [],
  learnings: NO_LEARNINGS,
  stealPrices: [],
  boardActions: { boxes: [], clearMarks: false, influenceToCraft: false },
  tileBonuses: [],
  tileChoices: NO_TILE_CHOICES,
  hexesPerScouting: 0,
  scouting: null,
};
