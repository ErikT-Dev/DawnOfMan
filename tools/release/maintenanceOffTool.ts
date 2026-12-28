import { registerHooks } from "node:module";
import { resolveExtensionlessImports } from "../simulator/resolveExtensionlessImports.ts";

registerHooks({ resolve: resolveExtensionlessImports });

const { connectToLiveSite } = await import("./connectToLiveSite.ts");
const { switchMaintenanceOff } = await import("./switchMaintenanceOff.ts");
const { switchOffByHandText } = await import("./switchOffByHandText.ts");

const site = connectToLiveSite();
if (site.ok) {
  process.exitCode = (await switchMaintenanceOff(site.value, console.log)) ? 0 : 1;
} else {
  console.log(`MAINTENANCE WAS NOT SWITCHED OFF: ${site.error}`);
  console.log(switchOffByHandText());
  process.exitCode = 1;
}
