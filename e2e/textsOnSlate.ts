import type { Page } from "@playwright/test";
import type { SlateText } from "./SlateText";

export async function textsOnSlate(page: Page): Promise<ReadonlyArray<SlateText>> {
  return page.getByRole("region", { name: "Game", exact: true }).evaluateAll((games) => {
    const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    function colourOf(css: string, opacity: number): readonly [number, number, number, number] {
      if (pen === null) {
        throw new Error("the browser cannot draw");
      }
      pen.clearRect(0, 0, 1, 1);
      pen.fillStyle = css;
      pen.fillRect(0, 0, 1, 1);
      const [red = 0, green = 0, blue = 0, alpha = 0] = pen.getImageData(0, 0, 1, 1).data;
      return [red, green, blue, (alpha / 255) * opacity];
    }
    function onSlate(text: string, holder: Element): ReadonlyArray<SlateText> {
      const layers: SlateText["colour"][] = [];
      let opacity = 1;
      for (let part: Element | null = holder; part !== null; part = part.parentElement) {
        const style = getComputedStyle(part);
        if (style.clipPath === "inset(50%)") {
          return [];
        }
        opacity *= Number(style.opacity);
        if (style.backgroundImage.includes("/rock-panels/")) {
          const colour = colourOf(getComputedStyle(holder).color, opacity);
          return [{ text, colour, layersOnSlate: layers.reverse() }];
        }
        layers.push(colourOf(style.backgroundColor, 1));
      }
      return [];
    }
    const found: SlateText[] = [];
    for (const game of games) {
      const walker = document.createTreeWalker(game, NodeFilter.SHOW_TEXT);
      while (walker.nextNode() !== null) {
        const text = walker.currentNode.textContent?.trim() ?? "";
        const holder = walker.currentNode.parentElement;
        const isRead = holder?.checkVisibility() === true && holder.closest(":disabled") === null;
        if (text !== "" && isRead) {
          found.push(...onSlate(text, holder));
        }
      }
    }
    return found;
  });
}
