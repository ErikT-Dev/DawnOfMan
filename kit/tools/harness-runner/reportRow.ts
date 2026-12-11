import { escapeHtml } from "./escapeHtml.ts";

function classOf(status: string): string {
  if (status.includes("not yet") || status === "no check yet" || status === "checked elsewhere") {
    return "later";
  }
  return status.split(" ")[0] ?? "";
}

export function reportRow(cells: ReadonlyArray<string>, status: string): string {
  const tds = cells.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("");
  return `<tr>${tds}<td class="${classOf(status)}">${escapeHtml(status)}</td></tr>`;
}
