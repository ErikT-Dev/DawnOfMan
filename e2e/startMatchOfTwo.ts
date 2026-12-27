import type { Browser, Page } from "@playwright/test";
import { playerOn } from "./playerOn";
import { secondWindow } from "./secondWindow";
import { startMatch } from "./startMatch";

export async function startMatchOfTwo(
  browser: Browser,
  page: Page,
  baseURL: string | undefined,
): Promise<void> {
  const ann = playerOn(page, "Ann");
  const bob = playerOn(await secondWindow(browser, page, baseURL ?? ""), "Bob");
  await startMatch(ann, bob);
}
