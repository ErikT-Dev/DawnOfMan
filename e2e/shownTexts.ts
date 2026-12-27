import type { Page } from "@playwright/test";

const NAMING_ATTRIBUTES = [
  "alt",
  "aria-description",
  "aria-label",
  "aria-roledescription",
  "aria-valuetext",
  "label",
  "placeholder",
  "title",
];

export async function shownTexts(page: Page): Promise<ReadonlyArray<string>> {
  const texts = await page
    .locator("body")
    .evaluate(
      (body: HTMLElement, attributes) => [
        document.title,
        ...body.innerText.split("\n"),
        ...[...body.querySelectorAll("*")].flatMap((element) =>
          attributes.map((attribute) => element.getAttribute(attribute) ?? ""),
        ),
        ...[...body.querySelectorAll("title, desc")].map((name) => name.textContent),
        ...[...body.querySelectorAll("input, textarea")].map((field) =>
          "value" in field ? String(field.value) : "",
        ),
      ],
      NAMING_ATTRIBUTES,
    );
  return texts.map((text) => text.trim()).filter((text) => text !== "");
}
