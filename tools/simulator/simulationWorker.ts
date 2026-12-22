import { registerHooks } from "node:module";
import { parentPort, workerData } from "node:worker_threads";
import * as v from "valibot";
import { resolveExtensionlessImports } from "./resolveExtensionlessImports.ts";
import { SIMULATION_OPTIONS_SCHEMA } from "./SIMULATION_OPTIONS_SCHEMA.ts";

registerHooks({ resolve: resolveExtensionlessImports });
const { simulateMatch } = await import("./simulateMatch.ts");

const chunk = v.parse(v.array(SIMULATION_OPTIONS_SCHEMA), workerData);
parentPort?.postMessage(chunk.map((options) => simulateMatch(options)));
