import type { GameState } from "../src/rules/GameState";
import type { HeldCard } from "../src/shared/HeldCard";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";

const EXPERIENCE = 7;

const CARDS: ReadonlyArray<HeldCard> = [
  { card: 3, discovered: ["Greens Eating", "Migration"], mastered: [], chosen: {} },
  { card: 10, discovered: ["Nut Eating"], mastered: [], chosen: {} },
  { card: 37, discovered: ["Water Sense"], mastered: [], chosen: {} },
];

export function islandWithBonuses(): GameState {
  const shown = partlyDiscoveredIsland();
  const tribes = shown.tribes.map((tribe) =>
    tribe.seat === shown.turn
      ? { ...tribe, cards: CARDS, experience: EXPERIENCE, markedBoxes: [1, 3] as const }
      : tribe,
  );
  return { ...shown, tribes };
}
