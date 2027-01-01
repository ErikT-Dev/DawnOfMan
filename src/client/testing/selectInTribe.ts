import { buttonInList } from "./buttonInList";
import { selectWith } from "./selectWith";

export function selectInTribe(entryName: string, place = 0): void {
  selectWith(buttonInList("Your tribe", entryName, place));
}
