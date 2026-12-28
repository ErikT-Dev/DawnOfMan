import { readFileSync } from "node:fs";
import * as v from "valibot";
import { parse } from "yaml";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

const WORKFLOW_SCHEMA = v.object({
  on: v.object({ push: v.object({ "paths-ignore": v.optional(v.array(v.string()), []) }) }),
});

export function readDeployIgnoredPaths(): ReadonlyArray<string> {
  const workflow: unknown = parse(readFileSync(RELEASE_SETTINGS.deployWorkflow, "utf8"));
  return v.parse(WORKFLOW_SCHEMA, workflow).on.push["paths-ignore"];
}
