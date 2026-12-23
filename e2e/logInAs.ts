import type { Page } from "@playwright/test";

export async function logInAs(
  page: Page,
  usernameOrEmail: string,
  password: string,
): Promise<void> {
  await page.getByLabel("Username or email address").fill(usernameOrEmail);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.keyboard.press("Enter");
}
