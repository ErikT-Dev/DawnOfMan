import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";
import {
  expectOnlyLargerScreenMessage,
  LARGER_SCREEN_TEXT,
  TOO_NARROW_SCREEN,
} from "./expectOnlyLargerScreenMessage";
import { hasHorizontalScrolling } from "./hasHorizontalScrolling";
import { screenshot } from "./screenshot";
import { test } from "./test";

async function expectNoAccessibilityViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
}

test("shows the game name as its heading at a desktop size", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Dawn of Man" })).toBeVisible();
  await expect(page.getByText(LARGER_SCREEN_TEXT)).toHaveCount(0);
  expect(await hasHorizontalScrolling(page)).toBe(false);
  await expectNoAccessibilityViolations(page);
  await screenshot(page, testInfo, "first-page");
});

test("draws the title in the painted font", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
    "font-family",
    /^"Painted Hand"/u,
  );
  function isLoaded(): Promise<boolean> {
    return page.evaluate(() =>
      [...document.fonts].some(
        (font) => font.family.includes("Painted Hand") && font.status === "loaded",
      ),
    );
  }
  await expect.poll(isLoaded).toBe(true);
});

test("fills in a username that a new player can use as it is", async ({ page }) => {
  await page.goto("/");
  const field = page.getByRole("textbox", { name: "Username" });
  await expect(field).toHaveValue(/^[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+$/u);
  const username = await field.inputValue();
  await page.getByRole("button", { name: "Create room" }).click();
  await expect(page.getByRole("heading", { name: "Waiting room" })).toBeVisible();
  await expect(page.getByText(`${username} (you)`)).toBeVisible();
});

test("links the tab icon as an SVG with a PNG fallback that both load", async ({ page }) => {
  await page.goto("/");
  const icons = page.locator('head link[rel="icon"]');
  await expect(icons).toHaveCount(2);
  const linked = await icons.evaluateAll((links) =>
    links.map((link) => ({ type: link.getAttribute("type"), href: link.getAttribute("href") })),
  );
  expect(linked).toEqual([
    { type: "image/svg+xml", href: "/favicon.svg" },
    { type: "image/png", href: "/favicon.png" },
  ]);
  for (const { type, href } of linked) {
    const response = await page.request.get(href ?? "");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(type ?? "");
    expect((await response.body()).length).toBeGreaterThan(0);
  }
});

test("shows the painted tent beside the site's name as the tab icon", async ({ page }) => {
  const [tabIcon, titleTent] = await Promise.all(
    ["/favicon.svg", "/painted-tent.svg"].map(async (address) =>
      (await (await page.request.get(address)).text()).replace(/ viewBox="[^"]+"/u, ""),
    ),
  );
  expect(tabIcon).toContain("<svg");
  expect(tabIcon).toBe(titleTent);
});

test("shows only the larger screen message under 1280 pixels wide", async ({ page }) => {
  await page.setViewportSize(TOO_NARROW_SCREEN);
  await page.goto("/");
  await expectOnlyLargerScreenMessage(page);
  await expectNoAccessibilityViolations(page);
});
