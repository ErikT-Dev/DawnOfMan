import { registerHooks } from "node:module";
import * as v from "valibot";
import { resolveExtensionlessImports } from "../simulator/resolveExtensionlessImports.ts";
import { SITE_SCENARIO_SCHEMA } from "./SITE_SCENARIO_SCHEMA.ts";

registerHooks({ resolve: resolveExtensionlessImports });
const { playSiteScenario } = await import("./playSiteScenario.ts");
const { SITE_SERVER } = await import("./SITE_SERVER.ts");

async function answerScenario(message: unknown): Promise<void> {
  process.send?.(await playSiteScenario(v.parse(SITE_SCENARIO_SCHEMA, message)));
}

process.on("message", (message) => {
  void answerScenario(message);
});
process.once("disconnect", () => {
  void SITE_SERVER.close().finally(() => process.exit());
});
