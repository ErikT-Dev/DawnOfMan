import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { RULEBOOK_SECTIONS } from "./RULEBOOK_SECTIONS.ts";
import { readText } from "./readText.ts";
import type { SpecSection } from "./SpecSection.ts";

export function readSpecSections(): ReadonlyArray<SpecSection> {
  return RULEBOOK_SECTIONS.map((name) => ({
    name,
    text: readText(`${RULEBOOK_PATHS.specFolder}/${name}.md`),
  }));
}
