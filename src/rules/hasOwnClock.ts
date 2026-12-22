import type { WaitingChoice } from "../shared/WaitingChoice";

export function hasOwnClock(choice: WaitingChoice | null): choice is Exclude<WaitingChoice, { readonly kind: "make_room" }> {
  return choice !== null && choice.kind !== "make_room";
}
