import * as v from "valibot";
import type { ScenarioStep } from "../../kit/tools/harness-runner/ScenarioStep.ts";
import { SITE_STEP_SCHEMA } from "./SITE_STEP_SCHEMA.ts";
import type { SiteStep } from "./SiteStep.ts";

export function readSiteStep(step: ScenarioStep): SiteStep {
  const fields = typeof step === "string" ? { action: step } : step;
  const read = v.safeParse(SITE_STEP_SCHEMA, fields);
  if (!read.success) {
    const issues = read.issues.map((issue) => issue.message).join("; ");
    throw new Error(`the site driver does not handle the step ${JSON.stringify(fields)}: ${issues}`);
  }
  return read.output;
}
