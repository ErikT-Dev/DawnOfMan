import type { GameState } from "../src/rules/GameState";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";

const ACTION_FOR_EVERY_CHOICE = 3;
const UNLOCKED = ["hex exhaustion", "domestication"] as const;

export function islandWithTileActions(): GameState {
  const shown = partlyDiscoveredIsland();
  const tribes = shown.tribes.map((tribe) => ({
    ...tribe,
    action: ACTION_FOR_EVERY_CHOICE,
    unlocked: UNLOCKED,
    traditions: { ...tribe.traditions, "Free exhaustion": 1 },
  }));
  return { ...shown, tribes };
}
