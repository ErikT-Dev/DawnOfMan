import type { WaitingChoice } from "../shared/WaitingChoice";
import { playerName } from "./playerName";

export function waitingChoiceNotice(choice: WaitingChoice, players: ReadonlyArray<string>): string {
  const name = playerName(players, choice.by);
  switch (choice.kind) {
    case "make_room":
      return `${name}'s pool is full: ${name} is choosing whether to give up a resource for the ${choice.resource}.`;
    case "lose_unit":
      return `${name}'s Health reached 0: ${name} is choosing a unit to lose.`;
    case "escape":
      return `${name}'s unit was attacked: ${name} is choosing where it escapes to.`;
    default: {
      const unhandled: never = choice;
      throw new Error(`Unhandled waiting choice ${JSON.stringify(unhandled)}`);
    }
  }
}
