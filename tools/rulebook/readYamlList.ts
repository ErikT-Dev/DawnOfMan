import { parse } from "yaml";
import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import { readText } from "./readText.ts";
import { recordListField } from "./recordListField.ts";

export function readYamlList(
  path: string,
  key: string,
): ReadonlyArray<Readonly<Record<string, unknown>>> {
  const document: unknown = parse(readText(path));
  if (!isRecord(document)) {
    throw new Error(`${path} must hold a mapping`);
  }
  return recordListField(document, key);
}
