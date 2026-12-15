import { CARD_INTENT_TYPES } from "./CARD_INTENT_TYPES";
import type { CardIntentType } from "./CardIntentType";

export function isCardIntent<Intent extends { readonly type: string }>(
  intent: Intent,
): intent is Extract<Intent, { readonly type: CardIntentType }> {
  return CARD_INTENT_TYPES.some((type) => type === intent.type);
}
