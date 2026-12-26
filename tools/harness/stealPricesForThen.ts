import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { StealPrice } from "../../src/shared/StealPrice.ts";

export function stealPricesForThen(
  prices: ReadonlyArray<StealPrice>,
  expected: unknown,
): unknown {
  const expectedPrices = isRecord(expected) ? expected : {};
  const hasUnexpectedPrice = prices.some(({ card }) => !(String(card) in expectedPrices));
  return hasUnexpectedPrice
    ? prices
    : Object.fromEntries(prices.map(({ card, influence }) => [String(card), influence]));
}
