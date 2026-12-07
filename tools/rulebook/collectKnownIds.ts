import { collectDefinedRules } from "../../kit/tools/harness-check/collectDefinedRules.ts";
import { sectionPrefixOf } from "./sectionPrefixOf.ts";
import type { SpecSection } from "./SpecSection.ts";

const SECTION_HEADING = /^## (\d+)\./gm;

export function collectKnownIds(sections: ReadonlyArray<SpecSection>): ReadonlySet<string> {
  const ids = sections.flatMap((section) => {
    const prefix = sectionPrefixOf(section.text);
    const sectionIds =
      prefix === ""
        ? []
        : [...section.text.matchAll(SECTION_HEADING)].map((match) => `${prefix}${match[1] ?? ""}`);
    return [...collectDefinedRules(section.text), ...sectionIds];
  });
  return new Set(ids);
}
