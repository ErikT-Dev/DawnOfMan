import { viewFor } from "../src/rules/viewFor";
import type { PlayerView } from "../src/shared/PlayerView";
import { partlyDiscoveredIsland } from "./partlyDiscoveredIsland";

export function viewWithTraditions(): PlayerView {
  const state = partlyDiscoveredIsland();
  const view = viewFor(state, state.turn, 0);
  return {
    ...view,
    tribes: view.tribes.map((tribe) =>
      tribe.seat === view.seat
        ? {
            ...tribe,
            homeTerrain: "Mountain Belt",
            traditions: { ...tribe.traditions, "Choose home terrain": 1, "Better storage": 2 },
            spiritGuidance: [1, 7, 10],
          }
        : tribe,
    ),
    own: {
      ...view.own,
      actionChecks: {
        ...view.own.actionChecks,
        spiritGuidances: view.own.actionChecks.spiritGuidances.map((guidance) =>
          guidance.number === 5 ? { ...guidance, check: { kind: "possible" } } : guidance,
        ),
      },
      foodPrices: [
        {
          action: { type: "receive_spirit_guidance", number: 4 },
          food: 5,
          health: 4,
          missingFood: 4,
        },
      ],
    },
  };
}
