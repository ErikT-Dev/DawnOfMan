import { pickAtRandom } from "../../src/rules/pickAtRandom.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { intentStep } from "./intentStep.ts";
import { intentsToTakeBack } from "./intentsToTakeBack.ts";
import { SIMULATION_COUNTS } from "./SIMULATION_COUNTS.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { stepContextOf } from "./stepContextOf.ts";

function stepWith(run: SimulationRun, intent: GameIntent, label: string): SimulatedStep {
  const context = stepContextOf(run, run.undoRng);
  const seat = context.actingSeat;
  return intentStep(
    context,
    {
      seat,
      token: context.tokenOf(seat),
      protocolVersion: PROTOCOL_VERSION,
      stateVersionShift: 0,
    },
    intent,
    label,
  );
}

export function takingBackStep(run: SimulationRun): SimulatedStep | undefined {
  const { undoShare } = run.options;
  if (run.undosLeft > 0) {
    run.undosLeft -= 1;
    return stepWith(run, { type: "undo" }, "");
  }
  const drawn = run.undoRng();
  if (drawn < undoShare) {
    run.undosLeft = Math.floor(run.undoRng() * SIMULATION_COUNTS.mostUndosInARow);
    return stepWith(run, { type: "undo" }, "");
  }
  if (drawn >= undoShare * SIMULATION_COUNTS.triesToTakeBackPerUndo) {
    return undefined;
  }
  const tried = pickAtRandom(intentsToTakeBack(run), run.undoRng);
  if (tried === undefined) {
    return undefined;
  }
  run.undosLeft = 1;
  return stepWith(run, tried, " (to take it back)");
}
