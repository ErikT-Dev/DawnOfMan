import { useSyncExternalStore } from "react";
import type { SiteStore } from "./SiteStore";
import type { SiteStoreState } from "./SiteStoreState";

export function useSiteStoreState(store: SiteStore): SiteStoreState {
  return useSyncExternalStore(store.subscribe, store.getState);
}
