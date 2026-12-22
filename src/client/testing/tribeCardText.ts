import { within } from "@testing-library/react";

function termText(term: HTMLElement): string {
  const icon = within(term).queryByRole("img");
  return icon?.getAttribute("aria-label") ?? term.textContent;
}

export function tribeCardText(card: HTMLElement): string {
  const name = within(card).getByRole("button").textContent;
  const status = within(card).getByText(/^(Playing|Waiting|Away)$/u).textContent;
  const definitions = within(card).getAllByRole("definition");
  const counts = within(card)
    .getAllByRole("term")
    .map((term, index) => `${termText(term)} ${definitions[index]?.textContent ?? ""}`)
    .join(", ");
  const line = within(card).getByText(/ units? · /u).textContent;
  return [name, status, counts, line].join(" · ");
}
