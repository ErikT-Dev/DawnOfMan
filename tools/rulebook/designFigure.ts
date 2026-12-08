import { escapeHtml } from "./escapeHtml.ts";

export function designFigure(file: string, description: string, caption: string): string {
  return `<figure class="picture"><img src="design/${file}" alt="${escapeHtml(description)}" loading="lazy" width="1920"><figcaption>${escapeHtml(caption)}</figcaption></figure>`;
}
