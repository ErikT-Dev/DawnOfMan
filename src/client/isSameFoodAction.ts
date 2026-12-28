import type { FoodAction } from "../shared/FoodAction";

export function isSameFoodAction(first: FoodAction, second: FoodAction): boolean {
  switch (first.type) {
    case "scout":
      return second.type === "scout";
    case "forage":
      return second.type === "forage" && second.at === first.at;
    case "receive_spirit_guidance":
      return second.type === "receive_spirit_guidance" && second.number === first.number;
    case "use_ability":
      return second.type === "use_ability" && second.tech === first.tech;
  }
}
