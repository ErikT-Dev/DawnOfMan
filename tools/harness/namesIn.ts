import * as v from "valibot";

const NAMED_ENTRIES_SCHEMA = v.array(v.object({ name: v.string() }));

export function namesIn(expected: unknown): ReadonlyArray<string> {
  return v.parse(NAMED_ENTRIES_SCHEMA, expected).map(({ name }) => name);
}
