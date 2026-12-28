import { registerHooks } from "node:module";
import { setTimeout as pause } from "node:timers/promises";
import { resolveExtensionlessImports } from "../simulator/resolveExtensionlessImports.ts";

registerHooks({ resolve: resolveExtensionlessImports });

const { connectToLiveSite } = await import("./connectToLiveSite.ts");
const { findCheckProblem } = await import("./findCheckProblem.ts");
const { findGitHubProblem } = await import("./findGitHubProblem.ts");
const { findPushProblem } = await import("./findPushProblem.ts");
const { pushMaster } = await import("./pushMaster.ts");
const { readDeployIgnoredPaths } = await import("./readDeployIgnoredPaths.ts");
const { release } = await import("./release.ts");
const { runCommand } = await import("./runCommand.ts");

let isStopRequested = false;
for (const signal of ["SIGINT", "SIGTERM", "SIGBREAK", "SIGHUP"] as const) {
  process.on(signal, () => {
    isStopRequested = true;
    console.log("Stopping. Wait: maintenance must not be left on.");
  });
}

const site = connectToLiveSite();
if (site.ok) {
  const isReleased = await release({
    say: console.log,
    findProblem: () =>
      findPushProblem(runCommand, readDeployIgnoredPaths()) ??
      findCheckProblem(runCommand) ??
      findGitHubProblem(runCommand),
    askSite: site.value,
    push: async () =>
      pushMaster(runCommand, console.log, async (milliseconds) => pause(milliseconds)),
    isStopRequested: () => isStopRequested,
  });
  process.exitCode = isReleased ? 0 : 1;
} else {
  console.log(`Nothing was released, and the site was left as it is: ${site.error}`);
  process.exitCode = 1;
}
