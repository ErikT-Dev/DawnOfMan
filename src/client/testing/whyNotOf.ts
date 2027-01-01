import { screen } from "@testing-library/react";

export function whyNotOf(buttonName: string): string | null {
  const button = screen.getByRole("button", { name: buttonName });
  if (button.getAttribute("aria-disabled") !== "true") {
    return null;
  }
  const reason = document.getElementById(button.getAttribute("aria-describedby") ?? "");
  return reason?.textContent ?? "";
}
