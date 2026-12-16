import type { Rng } from "./Rng";

const SEED_RANGE = 4_294_967_296;

export function nextSeedOf(rng: Rng): number {
  return Math.floor(rng() * SEED_RANGE);
}
