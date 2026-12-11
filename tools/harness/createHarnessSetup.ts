import type { HarnessSetup } from "../../kit/tools/harness-runner/HarnessSetup.ts";
import { GAME_DRIVER } from "./GAME_DRIVER.ts";
import { readBudgetLimits } from "./readBudgetLimits.ts";
import { runProjectChecks } from "./runProjectChecks.ts";
import { SITE_DRIVER } from "./SITE_DRIVER.ts";

export function createHarnessSetup(): HarnessSetup {
  return {
    drivers: [GAME_DRIVER, SITE_DRIVER],
    budgetLimits: readBudgetLimits(),
    budgetsCheckedElsewhere: {},
    runProjectChecks,
  };
}
