import type { Rng } from "./Rng";

export function pickAtRandom<Item>(items: ReadonlyArray<Item>, rng: Rng): Item | undefined {
  return items[Math.floor(rng() * items.length)];
}
