import type { Browser, Page } from "@playwright/test";

export async function secondWindow(browser: Browser, first: Page, baseURL: string): Promise<Page> {
  const context = await browser.newContext({ viewport: first.viewportSize(), baseURL });
  return context.newPage();
}
