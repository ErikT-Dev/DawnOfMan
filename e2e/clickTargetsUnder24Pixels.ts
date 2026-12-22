import type { Page } from "@playwright/test";

const MIN_CLICK_TARGET_PX = 24;

const CLICKABLE = [
  "a[href]",
  "button",
  "input:not([type=hidden])",
  "select",
  "textarea",
  "summary",
  "[role=button]",
  "[role=link]",
  "[role=tab]",
  "[role=checkbox]",
  "[role=radio]",
  "[role=menuitem]",
  "[role=option]",
].join(",");

export async function clickTargetsUnder24Pixels(page: Page): Promise<ReadonlyArray<string>> {
  return page.locator(CLICKABLE).evaluateAll(
    (elements, minimum) =>
      elements.flatMap((element) => {
        const target = element.closest("label") ?? element;
        const { width, height } = target.getBoundingClientRect();
        const isShown = width > 0 && height > 0 && element.checkVisibility();
        const name = element.getAttribute("aria-label") ?? element.textContent;
        return isShown && (width < minimum || height < minimum)
          ? [`${element.tagName} "${name.trim()}" ${String(width)}x${String(height)}`]
          : [];
      }),
    MIN_CLICK_TARGET_PX,
  );
}
