import type { BlockReading } from "./BlockReading.ts";
import type { MarkdownBlock } from "./MarkdownBlock.ts";

const HEADING = /^(#+) (.*)$/;
const TABLE_SEPARATOR = /^\|[-|: ]+\|$/;

function isBlockStart(line: string): boolean {
  return line.startsWith("#") || line.startsWith("|") || line.startsWith("- ");
}

function readHeading(line: string, index: number): BlockReading {
  const match = HEADING.exec(line);
  const level = match?.[1]?.length ?? 1;
  return { block: { kind: "heading", level, text: match?.[2] ?? line }, next: index + 1 };
}

function readTable(lines: ReadonlyArray<string>, start: number): BlockReading {
  const rows: Array<ReadonlyArray<string>> = [];
  let index = start;
  for (let line = lines[index]; line?.startsWith("|") === true; line = lines[index]) {
    if (!TABLE_SEPARATOR.test(line)) {
      rows.push(
        line
          .slice(1, -1)
          .split("|")
          .map((cell) => cell.trim()),
      );
    }
    index += 1;
  }
  return { block: { kind: "table", rows }, next: index };
}

function continuesItem(lines: ReadonlyArray<string>, index: number): boolean {
  const line = lines[index] ?? "";
  if (line.startsWith("  ")) {
    return true;
  }
  const following = lines.slice(index).find((candidate) => candidate.trim() !== "");
  return line.trim() === "" && following?.startsWith("  ") === true;
}

function readList(lines: ReadonlyArray<string>, start: number): BlockReading {
  const items: string[][] = [];
  let index = start;
  while (index < lines.length) {
    const line = lines[index] ?? "";
    const current = items.at(-1);
    if (line.startsWith("- ")) {
      items.push([line.slice(2)]);
    } else if (current !== undefined && continuesItem(lines, index)) {
      current.push(line.slice(2));
    } else {
      break;
    }
    index += 1;
  }
  return { block: { kind: "list", items }, next: index };
}

function readParagraph(lines: ReadonlyArray<string>, start: number): BlockReading {
  const parts: string[] = [];
  let index = start;
  for (let line = lines[index] ?? ""; line.trim() !== ""; line = lines[index] ?? "") {
    if (index > start && isBlockStart(line)) {
      break;
    }
    parts.push(line.trim());
    index += 1;
  }
  return { block: { kind: "paragraph", text: parts.join(" ") }, next: index };
}

function readBlockAt(lines: ReadonlyArray<string>, index: number): BlockReading {
  const line = lines[index] ?? "";
  if (line.startsWith("#")) {
    return readHeading(line, index);
  }
  if (line.startsWith("|")) {
    return readTable(lines, index);
  }
  if (line.startsWith("- ")) {
    return readList(lines, index);
  }
  return readParagraph(lines, index);
}

export function parseMarkdownBlocks(lines: ReadonlyArray<string>): ReadonlyArray<MarkdownBlock> {
  const blocks: MarkdownBlock[] = [];
  let index = 0;
  while (index < lines.length) {
    if ((lines[index] ?? "").trim() === "") {
      index += 1;
    } else {
      const reading = readBlockAt(lines, index);
      blocks.push(reading.block);
      index = reading.next;
    }
  }
  return blocks;
}
