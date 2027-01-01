import { hexNeighbours } from "../src/client/hexNeighbours";
import type { GameState } from "../src/rules/GameState";
import type { HeldCard } from "../src/shared/HeldCard";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";

const HEALTH_HELD = 10;
const CARD_WITH_A_FOOD_PRICE: HeldCard = {
  card: 146,
  discovered: ["Cheese"],
  mastered: [],
  chosen: {},
};

export function islandWithMissingFood(food: number): GameState {
  const shown = partlyDiscoveredIsland();
  const inFog = shown.hexes.filter(({ isFaceUp }) => !isFaceUp).map(({ at }) => at);
  const birthHex = shown.hexes.find(
    ({ at, forage }) =>
      forage === "Birth" && hexNeighbours(at).some((next) => inFog.includes(next)),
  );
  if (birthHex === undefined) {
    throw new Error("the island has no Birth hex next to the fog");
  }
  return {
    ...shown,
    events: ["Empty", "Empty", "Empty"],
    hexes: shown.hexes.map((hex) => (hex === birthHex ? { ...hex, isFaceUp: true } : hex)),
    tribes: shown.tribes.map((tribe) =>
      tribe.seat === shown.turn
        ? {
            ...tribe,
            food,
            health: HEALTH_HELD,
            traditions: { ...tribe.traditions, "Healthier life": 1 },
            cards: [CARD_WITH_A_FOOD_PRICE],
            units: tribe.units.map((unit, index) =>
              index === 0
                ? {
                    ...unit,
                    kind: "Human",
                    at: birthHex.at,
                    movesUsed: 0,
                    isTapped: false,
                    isNew: false,
                  }
                : unit,
            ),
          }
        : tribe,
    ),
  };
}
