import { fireEvent, screen, within } from "@testing-library/react";

const NUMBER_BEFORE = /^\d+, /u;

export function pressInList(listName: string, buttonName: string, place = 0): void {
  const list = within(screen.getByRole("list", { name: listName }));
  const button = list.getAllByRole("button", {
    name: (name) => name.replace(NUMBER_BEFORE, "") === buttonName,
  })[place];
  if (button === undefined) {
    throw new Error(`no button ${buttonName} at place ${String(place)} in ${listName}`);
  }
  fireEvent.click(button);
}
