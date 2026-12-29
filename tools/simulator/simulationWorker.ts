import { registerHooks } from "node:module";
import { parentPort } from "node:worker_threads";
import * as v from "valibot";
import { resolveExtensionlessImports } from "./resolveExtensionlessImports.ts";
import { SIMULATION_OPTIONS_SCHEMA } from "./SIMULATION_OPTIONS_SCHEMA.ts";

registerHooks({ resolve: resolveExtensionlessImports });
const { simulateMatch } = await import("./simulateMatch.ts");

parentPort?.on("message", (options: unknown) => {
  parentPort?.postMessage(simulateMatch(v.parse(SIMULATION_OPTIONS_SCHEMA, options)));
});
