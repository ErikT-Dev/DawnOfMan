import { HEX_EFFECT_NAMES } from "../shared/HEX_EFFECT_NAMES";
import type { PriceNeeded } from "../shared/PriceNeeded";

const PRICE_NAMES = [...HEX_EFFECT_NAMES, "Experience"] as const;

export function neededText(needs: PriceNeeded): string {
  const parts = PRICE_NAMES.flatMap((name) => {
    const amount = needs[name];
    return amount === undefined ? [] : [`${String(amount)} ${name}`];
  });
  const last = parts.at(-1) ?? "";
  return parts.length < 2 ? `Needs ${last}` : `Needs ${parts.slice(0, -1).join(", ")} and ${last}`;
}
