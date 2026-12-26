import type { Page } from "@playwright/test";

export async function textsWithoutIcon(page: Page): Promise<ReadonlyArray<string>> {
  return page.getByRole("region", { name: "Game", exact: true }).evaluateAll((games) =>
    games.flatMap((game) => {
      const onlyForScreenReaders = [...game.querySelectorAll("*")].filter(
        (element) => getComputedStyle(element).clipPath === "inset(50%)",
      );
      const found: string[] = [];
      const walker = document.createTreeWalker(game, NodeFilter.SHOW_TEXT);
      while (walker.nextNode() !== null) {
        const text = walker.currentNode;
        const before = [text.previousSibling, text.parentElement?.previousElementSibling];
        const hasIcon = before.some(
          (node) => node instanceof Element && (node.matches("svg") || node.querySelector("svg")),
        );
        const isShown =
          text.parentElement?.checkVisibility() === true &&
          !onlyForScreenReaders.some((element) => element.contains(text));
        if (!hasIcon && isShown) {
          found.push(text.textContent ?? "");
        }
      }
      return found;
    }),
  );
}
