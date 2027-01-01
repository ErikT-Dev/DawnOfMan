import type { Locator } from "@playwright/test";

export async function coveredLabels(
  labels: Locator,
  others: Locator,
): Promise<ReadonlyArray<string>> {
  const places = await Promise.all(
    [labels, others].map((buttons) =>
      buttons.evaluateAll((elements) =>
        elements.flatMap((element) =>
          [element, ...element.querySelectorAll("span")].map((painted) => {
            const { left, right, top, bottom } = painted.getBoundingClientRect();
            return { name: element.getAttribute("aria-label"), left, right, top, bottom };
          }),
        ),
      ),
    ),
  );
  const [ofLabels = [], ofOthers = []] = places;
  return ofLabels.flatMap((button, index) =>
    [...ofLabels.slice(index + 1), ...ofOthers]
      .filter(
        (other) =>
          other.name !== button.name &&
          button.left < other.right &&
          other.left < button.right &&
          button.top < other.bottom &&
          other.top < button.bottom,
      )
      .map((other) => `${button.name ?? ""} covers ${other.name ?? ""}`),
  );
}
