import * as v from "valibot";
import type { ScenarioStep } from "../../kit/tools/harness-runner/ScenarioStep.ts";
import { SITE_GAME_STEP_ACTIONS } from "./SITE_GAME_STEP_ACTIONS.ts";
import { SITE_STEP_SCHEMA } from "./SITE_STEP_SCHEMA.ts";
import type { SiteStep } from "./SiteStep.ts";

function siteFieldsOf(step: ScenarioStep): Readonly<Record<string, unknown>> {
  const fields: Readonly<Record<string, unknown>> =
    typeof step === "string" ? { action: step } : step;
  if (SITE_GAME_STEP_ACTIONS.some((action) => action === fields["action"])) {
    const { as, tab, token, ...gameStep } = fields;
    return {
      action: "play",
      as,
      ...(tab === undefined ? {} : { tab }),
      ...(token === undefined ? {} : { token }),
      step: gameStep,
    };
  }
  const { as = fields["username"], raw } = fields;
  if (raw !== undefined) {
    return { action: "send_raw", as, raw };
  }
  return as === undefined ? fields : { ...fields, as };
}

export function readSiteStep(step: ScenarioStep): SiteStep {
  const fields = siteFieldsOf(step);
  const read = v.safeParse(SITE_STEP_SCHEMA, fields);
  if (!read.success) {
    const issues = read.issues.map((issue) => issue.message).join("; ");
    throw new Error(`the site driver does not handle the step ${JSON.stringify(fields)}: ${issues}`);
  }
  return read.output;
}
