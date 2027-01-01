import { screen, within } from "@testing-library/react";

const NUMBER_BEFORE = /^\d+, /u;

export function buttonInList(listName: string, buttonName: string, place = 0): HTMLElement {
  const list = within(screen.getByRole("list", { name: listName }));
  const button = list.getAllByRole("button", {
    name: (name) => name.replace(NUMBER_BEFORE, "") === buttonName,
  })[place];
  if (button === undefined) {
    throw new Error(`no button ${buttonName} at place ${String(place)} in ${listName}`);
  }
  return button;
}
