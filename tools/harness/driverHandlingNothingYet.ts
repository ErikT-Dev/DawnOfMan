import type { DriverSession } from "../../kit/tools/harness-runner/DriverSession.ts";
import type { ScenarioDriver } from "../../kit/tools/harness-runner/ScenarioDriver.ts";
import { stepKindOf } from "../../kit/tools/harness-runner/stepKindOf.ts";

function sessionHandlingNothing(driverName: string): DriverSession {
  return {
    runStep: (step) => {
      throw new Error(`the ${driverName} driver does not handle step ${stepKindOf(step)} yet`);
    },
    readThen: (field) => {
      throw new Error(`the ${driverName} driver does not handle then ${field} yet`);
    },
  };
}

export function driverHandlingNothingYet(name: string): ScenarioDriver {
  return {
    name,
    givenFields: new Set<string>(),
    steps: new Set<string>(),
    thenFields: new Set<string>(),
    startSession: () => sessionHandlingNothing(name),
  };
}
