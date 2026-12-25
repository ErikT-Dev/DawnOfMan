import { fork } from "node:child_process";
import { fileURLToPath } from "node:url";
import * as v from "valibot";
import { PLAYED_SITE_SCENARIO_SCHEMA } from "./PLAYED_SITE_SCENARIO_SCHEMA.ts";
import type { PlayedSiteScenario } from "./PlayedSiteScenario.ts";
import type { SiteScenario } from "./SiteScenario.ts";

type SiteScenarioProcess = {
  readonly play: (scenario: SiteScenario) => Promise<PlayedSiteScenario>;
  readonly close: () => Promise<void>;
};

export function startSiteScenarioProcess(): SiteScenarioProcess {
  const child = fork(fileURLToPath(new URL("./siteScenarioProcess.ts", import.meta.url)), {
    execArgv: [],
    serialization: "advanced",
  });
  const exited = new Promise<void>((resolve) => {
    child.once("exit", () => {
      resolve();
    });
  });

  async function play(scenario: SiteScenario): Promise<PlayedSiteScenario> {
    const answered = new Promise<unknown>((resolve) => {
      child.once("message", resolve);
    });
    child.send(scenario);
    const answer = await Promise.race([
      answered,
      exited.then(() => {
        throw new Error("a process that plays the site scenarios ended early");
      }),
    ]);
    return v.parse(PLAYED_SITE_SCENARIO_SCHEMA, answer);
  }

  async function close(): Promise<void> {
    if (child.connected) {
      child.disconnect();
    }
    await exited;
  }

  return { play, close };
}
