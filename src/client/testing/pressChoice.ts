import { fireEvent, screen, within } from "@testing-library/react";

export function pressChoice(groupName: string, choice: string): void {
  const group = within(screen.getByRole("group", { name: groupName }));
  fireEvent.click(group.getByRole("button", { name: choice }));
}
