import { SPIRIT_GUIDANCES } from "../shared/SPIRIT_GUIDANCES";
import type { TribeView } from "../shared/TribeView";
import type { IntentButton } from "./IntentButton";

export function spiritGuidanceIntents(tribe: TribeView): ReadonlyArray<IntentButton> {
  return SPIRIT_GUIDANCES.filter((number) => !tribe.spiritGuidance.includes(number)).map(
    (number) => ({
      name: `Receive spirit guidance ${String(number)}`,
      intent: { type: "receive_spirit_guidance", number },
    }),
  );
}
