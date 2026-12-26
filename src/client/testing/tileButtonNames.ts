import { screen, within } from "@testing-library/react";

export function tileButtonNames(): ReadonlyArray<string | null> {
  const list = screen.queryByRole("list", { name: "Tiles to choose" });
  return list === null
    ? []
    : within(list)
        .getAllByRole("button")
        .map((button) => button.getAttribute("aria-label"));
}
