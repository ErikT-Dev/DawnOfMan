import type { Page } from "@playwright/test";
import type { PanelText } from "./PanelText";

export async function textsOnPanel(page: Page, picture: string): Promise<ReadonlyArray<PanelText>> {
  return page.evaluate((address) => {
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
    function onPanel(text: string, holder: Element): ReadonlyArray<PanelText> {
      const layers: PanelText["colour"][] = [];
      let opacity = 1;
      for (let part: Element | null = holder; part !== null; part = part.parentElement) {
        const style = getComputedStyle(part);
        if (style.clipPath === "inset(50%)" || style.opacity === "0") {
          return [];
        }
        opacity *= Number(style.opacity);
        if (style.backgroundClip === "text") {
          continue;
        }
        const pictures = `${style.backgroundImage} ${style.borderImageSource}`;
        if (pictures.includes("-panels/") || pictures.includes("/label-")) {
          if (!pictures.includes(address)) {
            return [];
          }
          const shade = ["--button-shade", "--panel-shade"]
            .map((name) => style.getPropertyValue(name))
            .find((value) => value !== "");
          layers.push(colourOf(shade ?? "transparent", 1));
          const colour = colourOf(getComputedStyle(holder).color, opacity);
          return [{ text, colour, layersOnPanel: layers.reverse() }];
        }
        layers.push(colourOf(style.backgroundColor, 1));
      }
      return [];
    }
    const found: PanelText[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode() !== null) {
      const text = walker.currentNode.textContent?.trim() ?? "";
      const holder = walker.currentNode.parentElement;
      const isRead = holder?.checkVisibility() === true && holder.closest(":disabled") === null;
      if (text !== "" && isRead) {
        found.push(...onPanel(text, holder));
      }
    }
    return found;
  }, picture);
}
