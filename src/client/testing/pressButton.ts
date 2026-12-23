import { fireEvent, screen } from "@testing-library/react";

export function pressButton(name: string): void {
  fireEvent.click(screen.getByRole("button", { name }));
}
