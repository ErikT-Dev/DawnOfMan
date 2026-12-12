import type { GameIntent } from "../shared/GameIntent";

export function pendingIntentText(intent: GameIntent): string {
  switch (intent.type) {
    case "move":
      return "Moving the unit.";
    case "scout":
      return "Scouting.";
    case "end_turn":
      return "Ending the turn.";
    default: {
      const unhandled: never = intent;
      throw new Error(`Unhandled intent ${JSON.stringify(unhandled)}`);
    }
  }
}
