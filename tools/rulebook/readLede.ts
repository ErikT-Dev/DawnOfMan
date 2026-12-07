import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readText } from "./readText.ts";

const PITCH = /^## The pitch\n\n([\s\S]*?)\n\n/m;

export function readLede(): string {
  const pitch = PITCH.exec(readText(`${RULEBOOK_PATHS.specFolder}/overview.md`))?.[1];
  if (pitch === undefined) {
    throw new Error("overview.md must start its pitch under '## The pitch'");
  }
  return pitch.replace(/\s+/g, " ");
}
