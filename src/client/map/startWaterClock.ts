import { WATER_FRAMES_PER_SECOND } from "./WATER_FRAMES_PER_SECOND";
import type { WaterClockParts } from "./WaterClockParts";

const FRAME_MS = 1000 / WATER_FRAMES_PER_SECOND;

export function startWaterClock(parts: WaterClockParts): () => void {
  let lastTickMs = Number.NEGATIVE_INFINITY;
  let handle = 0;
  function step(nowMs: number): void {
    const sinceLastTick = nowMs - lastTickMs;
    if (!parts.isPageHidden() && sinceLastTick >= FRAME_MS) {
      lastTickMs = Number.isFinite(sinceLastTick) ? nowMs - (sinceLastTick % FRAME_MS) : nowMs;
      parts.onTick(nowMs / 1000);
    }
    handle = parts.requestFrame(step);
  }
  handle = parts.requestFrame(step);
  return () => {
    parts.cancelFrame(handle);
  };
}
