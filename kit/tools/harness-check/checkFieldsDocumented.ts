import { collectDocumentedWords } from "./collectDocumentedWords.ts";
import { HARNESS_PATHS } from "./HARNESS_PATHS.ts";
import type { HarnessFiles } from "./HarnessFiles.ts";
import type { HarnessProblem } from "./HarnessProblem.ts";
import { isRecord } from "./isRecord.ts";

function propertyNamesIn(schema: unknown): ReadonlyArray<string> {
  if (Array.isArray(schema)) {
    return schema.flatMap((entry: unknown) => propertyNamesIn(entry));
  }
  if (!isRecord(schema)) {
    return [];
  }
  const properties = schema["properties"];
  const own = isRecord(properties) ? Object.keys(properties) : [];
  return [...own, ...Object.values(schema).flatMap((value) => propertyNamesIn(value))];
}

export function checkFieldsDocumented(files: HarnessFiles): ReadonlyArray<HarnessProblem> {
  const documented = collectDocumentedWords(files.harnessText);
  const definitions = isRecord(files.scenarioFormat)
    ? files.scenarioFormat["definitions"]
    : undefined;
  if (!isRecord(definitions)) {
    return [
      {
        file: HARNESS_PATHS.scenarioFormat,
        where: "definitions",
        message: "the format has no definitions",
      },
    ];
  }
  return Object.entries(definitions).flatMap(([section, definition]) =>
    [...new Set(propertyNamesIn(definition))]
      .filter((field) => !documented.has(field))
      .map((field) => ({
        file: HARNESS_PATHS.harnessGuide,
        where: section,
        message: `field "${field}" is in the format but not explained in HARNESS.md`,
      })),
  );
}
