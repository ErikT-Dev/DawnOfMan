import { escapeHtml } from "./escapeHtml.ts";
import { iconTag } from "./iconTag.ts";
import { RESOURCE_NAMES } from "./RESOURCE_NAMES.ts";

const CODE = /`([^`]+)`/g;
const BOLD = /\*\*([^*]+)\*\*/g;
const RULE_REFERENCE = /\b([A-Z]{1,2}\d+(?:\.\d+)?)\b/g;
const UNIT = /\[(Human|Warrior|Leader)\](s?)/g;
const AMOUNT = new RegExp(`(^|[\\s(:,;])([+-]?\\d+) (${RESOURCE_NAMES.join("|")})\\b`, "g");

function linkRuleReference(knownIds: ReadonlySet<string>, whole: string, id: string): string {
  return knownIds.has(id) ? `<a href="#${id}">${id}</a>` : whole;
}

function unitSpan(wholeMatch: string, unit: string, plural: string): string {
  return `<span class="unit">${iconTag(unit)}${unit}${plural}</span>`;
}

function amountSpan(wholeMatch: string, before: string, amount: string, resource: string): string {
  return `${before}<span class="amt">${amount}&nbsp;${iconTag(resource)}<span class="rn">${resource}</span></span>`;
}

export function renderInline(text: string, knownIds: ReadonlySet<string>): string {
  return escapeHtml(text)
    .replace(CODE, "<code>$1</code>")
    .replace(BOLD, "<strong>$1</strong>")
    .replace(RULE_REFERENCE, (whole: string, id: string) => linkRuleReference(knownIds, whole, id))
    .replace(UNIT, unitSpan)
    .replace(AMOUNT, amountSpan);
}
