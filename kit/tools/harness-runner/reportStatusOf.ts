import type { ScenarioRun } from "./ScenarioRun.ts";

export function reportStatusOf({ result, isRequired }: ScenarioRun): string {
  if (isRequired) {
    if (result.status === "passes") {
      return "passes";
    }
    return result.status === "fails" ? "fails" : "cannot run yet";
  }
  if (result.status === "passes") {
    return "passes, not yet required";
  }
  return result.status === "fails" ? "fails, not yet required" : "not yet";
}
