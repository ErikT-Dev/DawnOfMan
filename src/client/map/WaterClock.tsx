import { useThree } from "@react-three/fiber";
import { useEffect, type ReactElement } from "react";
import { usePrefersReducedMotion } from "../usePrefersReducedMotion";
import { startWaterClock } from "./startWaterClock";
import { WATER_TIME } from "./WATER_TIME";

export function WaterClock(): ReactElement | null {
  const invalidate = useThree((three) => three.invalidate);
  const isStill = usePrefersReducedMotion();
  useEffect(() => {
    if (isStill) {
      return undefined;
    }
    return startWaterClock({
      requestFrame: (step) => window.requestAnimationFrame(step),
      cancelFrame: (handle) => {
        window.cancelAnimationFrame(handle);
      },
      isPageHidden: () => document.hidden,
      onTick: (seconds) => {
        WATER_TIME.setSeconds(seconds);
        invalidate();
      },
    });
  }, [isStill, invalidate]);
  return null;
}
