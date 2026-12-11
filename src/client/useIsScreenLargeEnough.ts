import { useSyncExternalStore } from "react";
import { MIN_SCREEN_WIDTH } from "./MIN_SCREEN_WIDTH";

const LARGE_ENOUGH_QUERY = `(min-width: ${String(MIN_SCREEN_WIDTH)}px)`;

function subscribeToScreenWidth(onChange: () => void): () => void {
  const query = window.matchMedia(LARGE_ENOUGH_QUERY);
  query.addEventListener("change", onChange);
  return () => {
    query.removeEventListener("change", onChange);
  };
}

function readIsScreenLargeEnough(): boolean {
  return window.matchMedia(LARGE_ENOUGH_QUERY).matches;
}

export function useIsScreenLargeEnough(): boolean {
  return useSyncExternalStore(subscribeToScreenWidth, readIsScreenLargeEnough);
}
