import { SCOUTING_INTENT_TYPES } from "./SCOUTING_INTENT_TYPES";
import type { ScoutingIntentType } from "./ScoutingIntentType";

export function isScoutingIntent<Intent extends { readonly type: string }>(
  intent: Intent,
): intent is Extract<Intent, { readonly type: ScoutingIntentType }> {
  return SCOUTING_INTENT_TYPES.some((type) => type === intent.type);
}
