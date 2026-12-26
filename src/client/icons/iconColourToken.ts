import type { GameIconName } from "./GameIconName";
import type { IconTone } from "./IconTone";

const OWN_COLOUR_TOKENS: Readonly<Partial<Record<GameIconName, string>>> = {
  Food: "--colour-resource-food",
  Health: "--colour-resource-health",
  Action: "--colour-resource-action",
  Influence: "--colour-resource-influence",
  Strength: "--colour-resource-strength",
  Opportunity: "--colour-resource-opportunity",
  Skill: "--colour-resource-skill",
  Culture: "--colour-resource-culture",
  Morale: "--colour-resource-morale",
  Production: "--colour-resource-production",
  Idea: "--colour-resource-idea",
  Birth: "--colour-resource-birth",
  "Victory points": "--colour-stat-victory-points",
  "End points": "--colour-stat-end-points",
  Age: "--colour-stat-age",
  Upkeep: "--colour-stat-upkeep",
  Experience: "--colour-stat-experience",
  Craft: "--colour-stat-craft",
};

export function iconColourToken(name: GameIconName, tone: IconTone): string | null {
  const ownToken = OWN_COLOUR_TOKENS[name];
  if (ownToken === undefined || tone === "current") {
    return null;
  }
  return tone === "own-dark" ? `${ownToken}-dark` : ownToken;
}
