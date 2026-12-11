import * as v from "valibot";
import { readJson } from "../shared/readJson";

export function readStoredJson<T>(text: string, schema: v.GenericSchema<unknown, T>): T {
  const json = readJson(text);
  if (!json.ok) {
    throw new Error("the room's storage holds text that is not JSON");
  }
  return v.parse(schema, json.value);
}
