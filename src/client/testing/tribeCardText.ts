import { within } from "@testing-library/react";

function termText(term: HTMLElement): string {
  const icon = within(term).queryByRole("img");
  return icon?.getAttribute("aria-label") ?? term.textContent;
}

const TRIBE_NAME = / · (?:blue|red|purple|yellow)$/u;

export function tribeCardText(card: HTMLElement): string {
  const name = within(card).getByText((unused, element) =>
    TRIBE_NAME.test(element?.textContent ?? ""),
  ).textContent;
  const status = within(card).getByText(/^(Playing|Waiting|Away)$/u).textContent;
  const definitions = within(card).getAllByRole("definition");
  const counts = within(card)
    .getAllByRole("term")
    .map((term, index) => `${termText(term)} ${definitions[index]?.textContent ?? ""}`)
    .join(", ");
  const line =
    within(card)
      .getByText(/ units? · /u)
      .closest("p")?.textContent ?? "";
  return [name, status, counts, line].join(" · ");
}
