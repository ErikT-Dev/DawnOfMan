import { screen, within } from "@testing-library/react";

export function selectedTiles(): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: "Map" }))
    .queryAllByRole("button", { pressed: true })
    .map((hex) => hex.textContent.replace("Map hex ", ""));
}
