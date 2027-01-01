import { screen, within } from "@testing-library/react";

export function usableButtonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .getAllByRole("button")
    .filter((button) => button.getAttribute("aria-disabled") !== "true")
    .map((button) => button.textContent);
}
