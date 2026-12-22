import type { LastingChange } from "../shared/LastingChange";
import type { LastingLearning } from "../shared/LastingLearning";
import type { LearningLine } from "./LearningLine";
import { learningSourceText } from "./learningSourceText";
import { signedAmount } from "./signedAmount";

const CHANGE_NAMES: Readonly<Record<LastingChange, string>> = {
  food_limit: "Food limit",
  resource_limit: "Resource limit",
  health_limit: "Health limit",
  holding_places: "Holding places",
  upkeep_level: "Upkeep level",
  trade_range: "Trade range",
};

export function lastingLearningLine(learning: LastingLearning): LearningLine {
  switch (learning.kind) {
    case "unlocked":
      return { what: "Unlocked", gain: learning.part, from: learningSourceText(learning.from) };
    case "home_terrain":
      return {
        what: "Home terrain",
        gain: learning.terrain,
        from: learningSourceText(learning.from),
      };
    case "change":
      return {
        what: CHANGE_NAMES[learning.change],
        gain: signedAmount(learning.amount),
        from: learningSourceText(learning.from),
      };
    case "free":
      return { what: "Free", gain: learning.part, from: learningSourceText(learning.from) };
    case "domestication":
      return { what: "Domesticated", gain: learning.domestication, from: "Domestication" };
  }
}
