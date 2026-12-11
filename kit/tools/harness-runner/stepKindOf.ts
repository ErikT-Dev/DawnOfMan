import type { ScenarioStep } from "./ScenarioStep.ts";

export function stepKindOf(step: ScenarioStep): string {
  if (typeof step === "string") {
    return step;
  }
  const action = step["action"];
  if (typeof action === "string") {
    return action;
  }
  return Object.keys(step)[0] ?? "empty step";
}
