import { isDeepStrictEqual } from "node:util";
import type { DriverSession } from "../../kit/tools/harness-runner/DriverSession.ts";
import type { ScenarioDriver } from "../../kit/tools/harness-runner/ScenarioDriver.ts";
import type { PlayedSiteScenario } from "./PlayedSiteScenario.ts";
import { SITE_DRIVER } from "./SITE_DRIVER.ts";
import type { SiteScenario } from "./SiteScenario.ts";

function expectPlayed(asked: unknown, played: unknown): void {
  if (!isDeepStrictEqual(asked, played)) {
    throw new Error("the site scenario played beforehand is not the one the harness asks for");
  }
}

function sessionOf(scenario: SiteScenario, played: PlayedSiteScenario): DriverSession {
  if (played.kind === "stopped") {
    throw new Error(played.message);
  }
  const { answers, problems } = played;
  const stepsAsked = scenario.when.values();
  return {
    runStep: (step) => {
      expectPlayed(step, stepsAsked.next().value);
    },
    readThen: (field, expected) => {
      expectPlayed(expected, scenario.then[field]);
      return answers[field];
    },
    problems: () => {
      expectPlayed(stepsAsked.next().done, true);
      return problems;
    },
  };
}

export function createPlayedSiteDriver(
  scenarios: ReadonlyArray<SiteScenario>,
  playedScenarios: Promise<ReadonlyArray<PlayedSiteScenario>>,
): ScenarioDriver {
  const scenariosAsked = scenarios.entries();
  return {
    ...SITE_DRIVER,
    startSession: async (given) => {
      const [index, scenario] = scenariosAsked.next().value ?? [];
      expectPlayed(given, scenario?.given);
      const played = index === undefined ? undefined : (await playedScenarios)[index];
      if (scenario === undefined || played === undefined) {
        throw new Error("the harness asks for a site scenario that was not played beforehand");
      }
      return sessionOf(scenario, played);
    },
  };
}
