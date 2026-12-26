import { createMatch } from "../src/rules/createMatch";
import type { GameState } from "../src/rules/GameState";
import { islandMatch } from "./islandMatch";
import { partlyDiscovered } from "./partlyDiscovered";

const ISLAND_SEED = 11;

export function partlyDiscoveredIsland(): GameState {
  const { state } = createMatch(2, ISLAND_SEED, Date.now());
  return partlyDiscovered(islandMatch(state));
}
