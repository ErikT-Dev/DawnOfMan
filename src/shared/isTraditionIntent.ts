import { TRADITION_INTENT_TYPES } from "./TRADITION_INTENT_TYPES";
import type { TraditionIntentType } from "./TraditionIntentType";

export function isTraditionIntent<Intent extends { readonly type: string }>(
  intent: Intent,
): intent is Extract<Intent, { readonly type: TraditionIntentType }> {
  return TRADITION_INTENT_TYPES.some((type) => type === intent.type);
}
