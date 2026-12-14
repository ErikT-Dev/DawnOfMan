import type { GameIntent } from "../shared/GameIntent";

export function pendingIntentText(intent: GameIntent): string {
  switch (intent.type) {
    case "move":
      return "Moving the unit.";
    case "scout":
      return "Scouting.";
    case "create":
      return "Creating a Human.";
    case "train":
      return "Training the unit.";
    case "forage":
      return "Foraging the hex.";
    case "exhaust":
      return "Exhausting the hex.";
    case "recover":
      return "Recovering the hex.";
    case "influence_to_craft":
      return "Turning Influence into craft.";
    case "spend_experience":
      return "Spending experience.";
    case "clear_marks":
      return "Clearing the marks.";
    case "make_room":
      return "Making room.";
    case "lose_unit":
      return "Choosing the unit to lose.";
    case "end_turn":
      return "Ending the turn.";
    default: {
      const unhandled: never = intent;
      throw new Error(`Unhandled intent ${JSON.stringify(unhandled)}`);
    }
  }
}
