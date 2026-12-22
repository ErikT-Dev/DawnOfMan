import { useSyncExternalStore } from "react";
import { screenScaleOf } from "./screenScaleOf";

function subscribeToWindowSize(onChange: () => void): () => void {
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("resize", onChange);
  };
}

function readScreenScale(): number {
  return screenScaleOf(window.innerWidth, window.innerHeight);
}

export function useScreenScale(): number {
  return useSyncExternalStore(subscribeToWindowSize, readScreenScale);
}
