import { useEffect } from "react";
import type { SiteStore } from "./SiteStore";
import { WAITING_ROOM_REFRESH_MS } from "./WAITING_ROOM_REFRESH_MS";

function refreshWhileVisible(store: SiteStore): void {
  if (document.visibilityState === "visible") {
    void store.refresh();
  }
}

export function useWaitingRoomRefresh(store: SiteStore, isWaiting: boolean): void {
  useEffect(() => {
    if (!isWaiting) {
      return undefined;
    }
    function refresh(): void {
      refreshWhileVisible(store);
    }
    const timer = window.setInterval(refresh, WAITING_ROOM_REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [store, isWaiting]);
}
