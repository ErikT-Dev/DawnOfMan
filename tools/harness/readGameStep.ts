import * as v from "valibot";
import type { ScenarioStep } from "../../kit/tools/harness-runner/ScenarioStep.ts";
import { GAME_STEP_SCHEMA } from "./GAME_STEP_SCHEMA.ts";
import type { GameStep } from "./GameStep.ts";

const STEP_FIELDS = new Set(Object.keys(GAME_STEP_SCHEMA.entries));

export function readGameStep(step: ScenarioStep): GameStep {
  const fields = typeof step === "string" ? { action: step } : step;
  const unhandled = Object.keys(fields).filter((field) => !STEP_FIELDS.has(field));
  if (unhandled.length > 0) {
    throw new Error(`the game driver does not handle step fields ${unhandled.join(", ")} yet`);
  }
  return v.parse(GAME_STEP_SCHEMA, fields);
}
