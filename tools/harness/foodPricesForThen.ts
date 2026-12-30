import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { FoodPrice } from "../../src/shared/FoodPrice.ts";

function priceForThen({ action, food, health }: FoodPrice): Readonly<Record<string, unknown>> {
  if (action.type === "use_ability") {
    return { action: action.type, discovery: action.tech, food, health };
  }
  const { type, ...details } = action;
  return { action: type, ...details, food, health };
}

export function foodPricesForThen(
  prices: ReadonlyArray<FoodPrice>,
  expected: unknown,
): ReadonlyArray<unknown> {
  const expectedPrices: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  const actual = prices.map(priceForThen);
  return expectedPrices.map((expectedPrice) => {
    const wanted = isRecord(expectedPrice) ? expectedPrice : {};
    return actual.find((price) =>
      ["action", "at", "number", "discovery"].every((field) => price[field] === wanted[field]),
    );
  });
}
