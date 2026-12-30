import { pickAtRandom } from "../../src/rules/pickAtRandom.ts";
import type { Rng } from "../../src/rules/Rng.ts";

const NUMBER_OF_NO_PIECE = 1_000_000;

export function orderNamedWrongly(order: ReadonlyArray<number>, rng: Rng): ReadonlyArray<number> {
  const [first = NUMBER_OF_NO_PIECE, ...others] = order;
  const wrongOrders = [
    others,
    [first, ...order],
    [first, first, ...others.slice(1)],
    [NUMBER_OF_NO_PIECE, ...others],
  ];
  return pickAtRandom(wrongOrders, rng) ?? [];
}
