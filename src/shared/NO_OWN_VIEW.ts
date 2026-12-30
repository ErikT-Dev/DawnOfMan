import { NO_ACTION_CHECKS } from "./NO_ACTION_CHECKS";
import { NO_EVENT_HINTS } from "./NO_EVENT_HINTS";
import { NO_LEARNINGS } from "./NO_LEARNINGS";
import { NO_TILE_CHOICES } from "./NO_TILE_CHOICES";
import type { OwnView } from "./OwnView";

export const NO_OWN_VIEW: OwnView = {
  hexes: [],
  pieces: [],
  learnings: NO_LEARNINGS,
  stealPrices: [],
  foodPrices: [],
  boardActions: { boxes: [], clearMarks: false, influenceToCraft: false },
  tileBonuses: [],
  tileChoices: NO_TILE_CHOICES,
  actionChecks: NO_ACTION_CHECKS,
  eventHints: NO_EVENT_HINTS,
  hexesPerScouting: 0,
  scouting: null,
};
