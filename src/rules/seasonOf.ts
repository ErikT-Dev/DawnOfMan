import type { Season } from "../shared/Season";

export function seasonOf(round: number): Season {
  return round % 2 === 1 ? "summer" : "winter";
}
