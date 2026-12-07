import { renderInline } from "./renderInline.ts";

const WHOLE_NUMBER = /^[−+-]?\d+$/;

function cellTag(
  tag: "th" | "td",
  text: string,
  isNumeric: boolean,
  knownIds: ReadonlySet<string>,
): string {
  const numericClass = isNumeric ? ' class="num"' : "";
  return `<${tag}${numericClass}>${renderInline(text, knownIds)}</${tag}>`;
}

export function renderTable(
  rows: ReadonlyArray<ReadonlyArray<string>>,
  knownIds: ReadonlySet<string>,
): string {
  const [head = [], ...body] = rows;
  const numericColumns = head.map(
    (heading, column) =>
      body.length > 0 && body.every((row) => WHOLE_NUMBER.test(row[column] ?? "")),
  );
  const headCells = head
    .map((text, column) => cellTag("th", text, numericColumns[column] === true, knownIds))
    .join("");
  const bodyRows = body
    .map(
      (row) =>
        `<tr>${row.map((text, column) => cellTag("td", text, numericColumns[column] === true, knownIds)).join("")}</tr>`,
    )
    .join("\n");
  return `<div class="scroll"><table class="stack"><thead><tr>${headCells}</tr></thead><tbody>\n${bodyRows}\n</tbody></table></div>`;
}
