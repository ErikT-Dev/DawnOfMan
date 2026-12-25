import type { PlayedSiteScenario } from "./PlayedSiteScenario.ts";
import { SITE_SCENARIO_SERVERS } from "./SITE_SCENARIO_SERVERS.ts";
import type { SiteScenario } from "./SiteScenario.ts";
import { startSiteScenarioProcess } from "./startSiteScenarioProcess.ts";

export async function playSiteScenarios(
  scenarios: ReadonlyArray<SiteScenario>,
): Promise<ReadonlyArray<PlayedSiteScenario>> {
  const waiting = scenarios.entries();
  const played: Array<PlayedSiteScenario> = [];

  async function playWaiting(): Promise<void> {
    const { play, close } = startSiteScenarioProcess();
    try {
      for (const [index, scenario] of waiting) {
        played[index] = await play(scenario);
      }
    } finally {
      await close();
    }
  }

  await Promise.all(Array.from({ length: SITE_SCENARIO_SERVERS }, playWaiting));
  return played;
}
