import { existsSync } from "node:fs";
import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { PublishedRulebook } from "./PublishedRulebook.ts";
import { RULEBOOK_PATHS } from "./RULEBOOK_PATHS.ts";
import { readText } from "./readText.ts";
import { textField } from "./textField.ts";

function fileHashes(value: unknown): Readonly<Record<string, string>> {
  if (!isRecord(value)) {
    throw new Error(`${RULEBOOK_PATHS.published} must list the published files`);
  }
  return Object.fromEntries(Object.keys(value).map((path) => [path, textField(value, path)]));
}

export function readPublishedRulebook(): PublishedRulebook | undefined {
  if (!existsSync(RULEBOOK_PATHS.published)) {
    return undefined;
  }
  const record: unknown = JSON.parse(readText(RULEBOOK_PATHS.published));
  if (!isRecord(record)) {
    throw new Error(`${RULEBOOK_PATHS.published} must hold an object`);
  }
  return {
    slug: textField(record, "slug"),
    url: textField(record, "url"),
    version: textField(record, "version"),
    files: fileHashes(record["files"]),
  };
}
