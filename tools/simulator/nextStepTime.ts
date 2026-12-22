import { clockViewOf } from "../../src/rules/clockViewOf.ts";
import type { Rng } from "../../src/rules/Rng.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulationRun } from "./SimulationRun.ts";

const SHORTEST_THINK_MS = 1000;

export function nextStepTime(run: SimulationRun, rng: Rng): number {
  const clock = clockViewOf(run.memory.room.state);
  const runOutShare =
    clock?.kind === "choice"
      ? SIMULATION_COUNTS.choiceRunOutShare
      : SIMULATION_COUNTS.turnRunOutShare;
  const isClockLeftAlone = clock !== null && rng() < runOutShare;
  const thinkMs = Math.floor(
    SHORTEST_THINK_MS + rng() * (run.options.longestThinkMs - SHORTEST_THINK_MS),
  );
  return (isClockLeftAlone ? Math.max(run.now, clock.deadline) : run.now) + thinkMs;
}
