import type { Locator } from "@playwright/test";

export async function partsWiderThanTheirPlace(panel: Locator): Promise<ReadonlyArray<string>> {
  return panel.evaluate((root) =>
    [root, ...root.querySelectorAll("*")].flatMap((part) =>
      part.clientWidth > 1 && part.scrollWidth > part.clientWidth
        ? [`${part.tagName} "${part.textContent.trim()}" by ${part.scrollWidth - part.clientWidth}`]
        : [],
    ),
  );
}
