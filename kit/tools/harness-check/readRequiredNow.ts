import { existsSync, readFileSync } from "node:fs";
import { parse } from "yaml";
import { HARNESS_PATHS } from "./HARNESS_PATHS.ts";
import { isPhaseEndRun } from "./isPhaseEndRun.ts";
import { readPhaseStatuses } from "./readPhaseStatuses.ts";
import { readRequiredList } from "./readRequiredList.ts";
import type { RequiredNowReading } from "./RequiredNowReading.ts";
import { selectRequiredNow } from "./selectRequiredNow.ts";

function parseRequiredFile(): unknown {
  try {
    return parse(readFileSync(HARNESS_PATHS.required, "utf8"));
  } catch {
    return undefined;
  }
}

export function readRequiredNow(): RequiredNowReading {
  const reading = readRequiredList(parseRequiredFile());
  if (!reading.isOk) {
    return reading;
  }
  const planOverview = existsSync(HARNESS_PATHS.planOverview)
    ? readFileSync(HARNESS_PATHS.planOverview, "utf8")
    : "";
  return {
    isOk: true,
    value: selectRequiredNow(reading.value, readPhaseStatuses(planOverview), isPhaseEndRun()),
  };
}
