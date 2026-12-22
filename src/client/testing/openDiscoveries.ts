import { fireEvent, screen } from "@testing-library/react";

export function openDiscoveries(): void {
  fireEvent.click(screen.getByRole("button", { name: /^Discoveries/u }));
}
