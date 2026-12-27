import type { ActionMessage } from "../shared/ActionMessage";
import type { GameIntent } from "../shared/GameIntent";
import type { ScoutingIntentType } from "../shared/ScoutingIntentType";

export function scoutingIntentOf(
  message: Extract<ActionMessage, { readonly type: ScoutingIntentType }>,
): GameIntent {
  switch (message.type) {
    case "start_scouting":
      return { type: "start_scouting", unit: message.unit, at: message.at };
    case "uncover":
      return { type: "uncover", at: message.at };
    case "finish_scouting":
      return {
        type: "finish_scouting",
        ...(message.moveTo === undefined ? {} : { moveTo: message.moveTo }),
      };
  }
}
