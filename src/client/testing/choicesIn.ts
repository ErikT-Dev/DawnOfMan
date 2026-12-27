import { screen, within } from "@testing-library/react";

export function choicesIn(groupName: string): ReadonlyArray<string> {
  return within(screen.getByRole("group", { name: groupName }))
    .getAllByRole("button")
    .map((button) => button.textContent);
}
