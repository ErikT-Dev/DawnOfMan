import type { GameIconName } from "./GameIconName";
import { iconFileName } from "./iconFileName";

const ICON_FILES: Readonly<Record<string, string>> = import.meta.glob<string>("./*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

const SVG_CONTENT = /^<svg[^>]*>([\s\S]*)<\/svg>\s*$/;

export function gameIconMarkup(name: GameIconName): string {
  const file = ICON_FILES[`./${iconFileName(name)}`];
  const content = file === undefined ? null : SVG_CONTENT.exec(file);
  if (content?.[1] === undefined) {
    throw new Error(`The icon ${name} has no drawing in src/client/icons.`);
  }
  return content[1].trim().replace(/>\s+</g, "><");
}
