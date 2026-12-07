import { parseMarkdownBlocks } from "./parseMarkdownBlocks.ts";
import { renderInline } from "./renderInline.ts";
import { renderMarkdownBlocks } from "./renderMarkdownBlocks.ts";
import { sectionPrefixOf } from "./sectionPrefixOf.ts";
import type { SpecSection } from "./SpecSection.ts";

const TITLE = /^# (.*)$/m;

export function renderSpecSection(
  section: SpecSection,
  knownIds: ReadonlySet<string>,
  figures: Readonly<Record<string, string>>,
): string {
  const title = TITLE.exec(section.text)?.[1] ?? section.name;
  const context = { knownIds, sectionPrefix: sectionPrefixOf(section.text), figures };
  const body = renderMarkdownBlocks(parseMarkdownBlocks(section.text.split("\n")), context);
  return `<section class="band" id="${section.name}"><div class="wrap text">\n<h2>${renderInline(title, knownIds)}</h2>\n${body}\n</div></section>`;
}
