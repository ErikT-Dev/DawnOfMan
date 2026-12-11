import { PHASE_END_RUN } from "./PHASE_END_RUN.ts";

export function isPhaseEndRun(): boolean {
  return process.env[PHASE_END_RUN.variable] === PHASE_END_RUN.value;
}
