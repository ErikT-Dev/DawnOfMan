import { DAY_MS } from "./DAY_MS";

export function endOfUtcDay(at: number): number {
  return (Math.floor(at / DAY_MS) + 1) * DAY_MS;
}
