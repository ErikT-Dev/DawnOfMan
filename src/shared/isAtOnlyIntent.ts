import { AT_ONLY_INTENT_TYPES } from "./AT_ONLY_INTENT_TYPES";
import type { AtOnlyIntentType } from "./AtOnlyIntentType";

export function isAtOnlyIntent<Intent extends { readonly type: string }>(
  intent: Intent,
): intent is Extract<Intent, { readonly type: AtOnlyIntentType }> {
  return AT_ONLY_INTENT_TYPES.some((type) => type === intent.type);
}
