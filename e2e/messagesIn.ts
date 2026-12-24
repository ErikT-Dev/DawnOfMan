import type { Locator, Page } from "@playwright/test";

export function messagesIn(page: Page): Locator {
  return page.getByRole("complementary", { name: "Chat messages" }).getByRole("listitem");
}
