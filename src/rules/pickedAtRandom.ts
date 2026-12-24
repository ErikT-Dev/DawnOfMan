import { pickAtRandom } from "./pickAtRandom";
import type { Rng } from "./Rng";

export function pickedAtRandom<Item>(items: ReadonlyArray<Item>, rng: Rng): Item {
  const item = pickAtRandom(items, rng);
  if (item === undefined) {
    throw new Error("a choice made at random has nothing to choose from");
  }
  return item;
}
