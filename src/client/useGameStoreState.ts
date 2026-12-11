import { useSyncExternalStore } from "react";
import type { GameStore } from "./GameStore";
import type { GameStoreState } from "./GameStoreState";

export function useGameStoreState(store: GameStore): GameStoreState {
  return useSyncExternalStore(store.subscribe, store.getState);
}
