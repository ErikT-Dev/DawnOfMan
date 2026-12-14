import { TYPE_ONLY_INTENT_TYPES } from "./TYPE_ONLY_INTENT_TYPES";
import type { TypeOnlyIntentType } from "./TypeOnlyIntentType";

export function isTypeOnlyIntent<Intent extends { readonly type: string }>(
  intent: Intent,
): intent is Extract<Intent, { readonly type: TypeOnlyIntentType }> {
  return TYPE_ONLY_INTENT_TYPES.some((type) => type === intent.type);
}
