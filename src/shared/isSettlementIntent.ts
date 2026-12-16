import { SETTLEMENT_INTENT_TYPES } from "./SETTLEMENT_INTENT_TYPES";
import type { SettlementIntentType } from "./SettlementIntentType";

export function isSettlementIntent<Intent extends { readonly type: string }>(
  intent: Intent,
): intent is Extract<Intent, { readonly type: SettlementIntentType }> {
  return SETTLEMENT_INTENT_TYPES.some((type) => type === intent.type);
}
