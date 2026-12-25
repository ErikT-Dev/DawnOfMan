import type { HarnessSetup } from "../../kit/tools/harness-runner/HarnessSetup.ts";
import type { PlayedSimulation } from "../simulator/PlayedSimulation.ts";
import { GAME_DRIVER } from "./GAME_DRIVER.ts";
import { readBudgetLimits } from "./readBudgetLimits.ts";
import { runProjectChecks } from "./runProjectChecks.ts";
import { SITE_DRIVER } from "./SITE_DRIVER.ts";

export function createHarnessSetup(
  playMatches: (isPhaseEnd: boolean) => Promise<PlayedSimulation>,
): HarnessSetup {
  return {
    drivers: [GAME_DRIVER, SITE_DRIVER],
    budgetLimits: readBudgetLimits(),
    budgetsCheckedElsewhere: {
      "emails-per-day": "the server tests of the daily cap in npm run test (src/server/reserveEmail.test.ts)",
      "d1-rows-read-per-lobby-load":
        "the server tests of the public rooms in npm run test (src/server/publicRooms.test.ts)",
      "d1-rows-written-per-match-start":
        "the server tests of the unfinished matches in npm run test (src/server/unfinishedMatches.test.ts)",
      "d1-rows-written-per-match-end":
        "the server tests of the end of a match in npm run test (src/server/endedRoom.test.ts)",
      "check-time": "the check's own timer in npm run check (tools/check/checkTool.ts)",
      "initial-download": "size-limit in npm run check (.size-limit.js)",
      "game-screen-code": "size-limit in npm run check (.size-limit.js)",
      "worker-requests-per-visit": "the browser tests in npm run e2e (e2e/firstPath.spec.ts)",
      "waiting-room-requests-per-minute": "the browser tests in npm run e2e (e2e/firstPath.spec.ts)",
    },
    runProjectChecks: async (isPhaseEnd) =>
      runProjectChecks(playMatches(isPhaseEnd), isPhaseEnd),
  };
}
