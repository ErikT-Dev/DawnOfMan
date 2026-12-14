import type { Page } from "@playwright/test";
import type { Player } from "./Player";

export function playerOn(page: Page, name: string): Player {
  return { page, username: `${name}-${Math.random().toString(36).slice(2, 8)}` };
}
