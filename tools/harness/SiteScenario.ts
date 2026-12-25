import type { Scenario } from "../../kit/tools/harness-runner/Scenario.ts";

export type SiteScenario = Pick<Scenario, "given" | "when" | "then">;
