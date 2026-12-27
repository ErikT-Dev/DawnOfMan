import type { GameStep } from "./GameStep.ts";
import type { SentStep } from "./SentStep.ts";

export function sentStepsOf(step: GameStep): ReadonlyArray<SentStep> {
  const { action } = step;
  if (action !== "scout") {
    return [{ ...step, action }];
  }
  const [first, ...later] = step.reveal ?? [];
  return [
    { ...step, action: "start_scouting", at: first },
    ...later.map((at): SentStep => ({ ...step, action: "uncover", at })),
    { ...step, action: "finish_scouting" },
  ];
}
