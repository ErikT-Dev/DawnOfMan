import { fireEvent } from "@testing-library/react";
import { buttonInList } from "./buttonInList";

export function pressInList(listName: string, buttonName: string, place = 0): void {
  fireEvent.click(buttonInList(listName, buttonName, place));
}
