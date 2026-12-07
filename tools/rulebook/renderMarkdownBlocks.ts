import type { MarkdownBlock } from "./MarkdownBlock.ts";
import { parseMarkdownBlocks } from "./parseMarkdownBlocks.ts";
import type { RenderContext } from "./RenderContext.ts";
import { renderInline } from "./renderInline.ts";
import { renderTable } from "./renderTable.ts";

const RULE_START = /^\*\*([A-Z]+\d+\.\d+)\*\* /;
const SECTION_NUMBER = /^(\d+)\./;

function renderHeading(level: number, text: string, context: RenderContext): string {
  if (level === 1) {
    return "";
  }
  const number = SECTION_NUMBER.exec(text)?.[1];
  const isSection = level === 2 && number !== undefined && context.sectionPrefix !== "";
  const id = isSection ? ` id="${context.sectionPrefix}${number}"` : "";
  const tag = level === 2 ? "h3" : "h4";
  return `<${tag}${id}>${renderInline(text, context.knownIds)}</${tag}>`;
}

function renderListItem(lines: ReadonlyArray<string>, context: RenderContext): string {
  const first = lines[0] ?? "";
  const ruleId = RULE_START.exec(first)?.[1];
  const body = ruleId === undefined ? lines : [first.replace(RULE_START, ""), ...lines.slice(1)];
  const [lead, ...rest] = parseMarkdownBlocks(body);
  const leadHtml =
    lead?.kind === "paragraph"
      ? renderInline(lead.text, context.knownIds)
      : renderMarkdownBlocks(lead === undefined ? [] : [lead], context);
  const content = `${leadHtml}${renderMarkdownBlocks(rest, context)}`;
  if (ruleId === undefined) {
    return `<li>${content}</li>`;
  }
  const figure = context.figures[ruleId] ?? "";
  return `<li id="${ruleId}" class="rule"><a class="rid" href="#${ruleId}">${ruleId}</a> ${content}${figure}</li>`;
}

function renderList(items: ReadonlyArray<ReadonlyArray<string>>, context: RenderContext): string {
  const isRuleList = items.some((item) => RULE_START.test(item[0] ?? ""));
  const listClass = isRuleList ? ' class="rules"' : "";
  return `<ul${listClass}>\n${items.map((item) => renderListItem(item, context)).join("\n")}\n</ul>`;
}

function renderBlock(block: MarkdownBlock, context: RenderContext): string {
  switch (block.kind) {
    case "heading":
      return renderHeading(block.level, block.text, context);
    case "paragraph":
      return `<p>${renderInline(block.text, context.knownIds)}</p>`;
    case "table":
      return renderTable(block.rows, context.knownIds);
    case "list":
      return renderList(block.items, context);
  }
}

export function renderMarkdownBlocks(
  blocks: ReadonlyArray<MarkdownBlock>,
  context: RenderContext,
): string {
  return blocks
    .map((block) => renderBlock(block, context))
    .filter((html) => html !== "")
    .join("\n");
}
