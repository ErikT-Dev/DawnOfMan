import { expect, type Page } from "@playwright/test";
import * as v from "valibot";
import { SESSION_TOKEN_ENTRY } from "../src/shared/SESSION_TOKEN_ENTRY";
import type { SessionToken } from "../src/shared/SessionToken";

const SESSION_TOKEN_KEY = "dawn-of-man.session-token";

export async function sessionTokenOf(page: Page): Promise<SessionToken> {
  const token = await page.evaluate((key) => localStorage.getItem(key), SESSION_TOKEN_KEY);
  expect(token).not.toBeNull();
  return v.parse(SESSION_TOKEN_ENTRY, token);
}
