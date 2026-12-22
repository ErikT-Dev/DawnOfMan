import { useEffect, useState } from "react";
import { CLOCK_TICK_MS } from "./CLOCK_TICK_MS";

export function useServerNow(clockOffsetMs: number): number {
  const [browserTime, setBrowserTime] = useState(() => Date.now());
  useEffect(() => {
    setBrowserTime(Date.now());
    const timer = window.setInterval(() => {
      setBrowserTime(Date.now());
    }, CLOCK_TICK_MS);
    return () => {
      window.clearInterval(timer);
    };
  }, [clockOffsetMs]);
  return browserTime + clockOffsetMs;
}
