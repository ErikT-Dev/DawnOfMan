import type { CommandRunner } from "./CommandRunner.ts";
import { findPassedCheck } from "./findPassedCheck.ts";

export function findCheckProblem(run: CommandRunner): string | null {
  const { kind } = findPassedCheck(run);
  switch (kind) {
    case "found":
      return null;
    case "none":
      return "no Check run on GitHub has passed with exactly this code, so the deploy would run the whole check with the site closed. See Deploying in docs/plan/README.md.";
    case "no_answer":
      return "GitHub did not say which Check runs have passed. Try gh auth status.";
  }
}
