import { screen, within } from "@testing-library/react";

export function listedPlayers(): ReadonlyArray<string | null> {
  const players = screen.getByRole("list", { name: /^Players/u });
  return within(players)
    .getAllByRole("listitem")
    .map((item) => item.textContent);
}
