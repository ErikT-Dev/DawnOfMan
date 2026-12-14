import type { HexEffectName } from "./HexEffectName";
import type { TribeView } from "./TribeView";

export function heldAmountOf(
  tribe: Pick<TribeView, "food" | "health" | "action" | "influence" | "strength" | "resources">,
  name: HexEffectName,
): number {
  switch (name) {
    case "Food":
      return tribe.food;
    case "Health":
      return tribe.health;
    case "Action":
      return tribe.action;
    case "Influence":
      return tribe.influence;
    case "Strength":
      return tribe.strength;
    case "Opportunity":
    case "Skill":
    case "Culture":
    case "Morale":
    case "Production":
    case "Idea":
    case "Birth":
      return tribe.resources[name];
  }
}
