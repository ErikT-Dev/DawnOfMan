import type { Rng } from "./Rng";

export function shuffled<Item>(items: ReadonlyArray<Item>, rng: Rng): ReadonlyArray<Item> {
  return items.reduce<ReadonlyArray<Item>>((drawn, item) => {
    const place = Math.floor(rng() * (drawn.length + 1));
    return [...drawn.slice(0, place), item, ...drawn.slice(place)];
  }, []);
}
