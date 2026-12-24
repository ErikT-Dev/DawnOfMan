import type { Browser, Page } from "@playwright/test";
import type { Player } from "./Player";

export async function freshWindow(browser: Browser, { page }: Player): Promise<Page> {
  const context = await browser.newContext({
    viewport: page.viewportSize(),
    baseURL: new URL(page.url()).origin,
    storageState: await page.context().storageState(),
  });
  await page.close();
  return context.newPage();
}
