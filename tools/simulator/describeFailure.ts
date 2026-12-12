import type { PlayedMatch } from "./PlayedMatch.ts";
import type { MatchFailure } from "./MatchFailure.ts";

export function describeFailure({ options }: PlayedMatch, failure: MatchFailure): string {
  const steps = failure.stepLog.map((step, index) => `${String(index + 1)}. ${step}`).join("; ");
  return `seed ${String(options.seed)}, ${String(options.players)} players, after step ${String(failure.step)}: ${failure.problem} (steps: ${steps === "" ? "none" : steps})`;
}
