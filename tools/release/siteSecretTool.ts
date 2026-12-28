import { registerHooks } from "node:module";
import { resolveExtensionlessImports } from "../simulator/resolveExtensionlessImports.ts";

registerHooks({ resolve: resolveExtensionlessImports });

const { connectToLiveSite } = await import("./connectToLiveSite.ts");
const { siteFailureText } = await import("./siteFailureText.ts");

async function findSecretProblem(): Promise<string | null> {
  const site = connectToLiveSite();
  if (!site.ok) {
    return site.error;
  }
  const answer = await site.value(null);
  return answer.ok ? null : siteFailureText(answer.error);
}

const problem = await findSecretProblem();
console.log(problem === null ? "The secret opens the live site." : `Problem: ${problem}`);
process.exitCode = problem === null ? 0 : 1;
