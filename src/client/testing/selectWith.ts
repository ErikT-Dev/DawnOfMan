import { fireEvent } from "@testing-library/react";

export function selectWith(button: HTMLElement): void {
  if (button.getAttribute("aria-pressed") !== "true") {
    fireEvent.click(button);
  }
}
