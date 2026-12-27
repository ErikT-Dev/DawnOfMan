import { expect, type Page } from "@playwright/test";

export async function joinARoomThatIsNotThere(page: Page): Promise<void> {
  await page.getByRole("textbox", { name: "Room code" }).fill("ZZZZZZ");
  await page.getByRole("button", { name: "Join room" }).click();
  await expect(page.getByRole("alert")).toHaveText("No room has that code.");
  await expect(page.getByRole("alert")).toBeInViewport({ ratio: 1 });
}
