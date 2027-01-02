import { apply } from "../../src/rules/apply.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import type { SimulationRun } from "./SimulationRun.ts";
import { tribeActionsOffered } from "./tribeActionsOffered.ts";
import { unitActionsOffered } from "./unitActionsOffered.ts";

const RARELY_TAKEN_BACK: ReadonlyArray<GameIntent["type"]> = [
  "create",
  "train",
  "exhaust",
  "recover",
  "hunt",
  "build",
  "upgrade",
  "rebuild",
  "domesticate",
  "receive_spirit_guidance",
  "pay",
  "choose_later",
  "clear_marks",
];

function intentsOffered(run: SimulationRun): ReadonlyArray<GameIntent> {
  const view = run.heldViews.get(run.memory.room.state.turn);
  if (view === undefined) {
    return [];
  }
  return [
    ...view.own.actionChecks.units.flatMap(({ unit, actions }) =>
      unitActionsOffered(
        view,
        unit,
        actions.filter(({ check }) => check.kind === "possible"),
      ),
    ),
    ...tribeActionsOffered(view),
  ]
    .filter(({ check }) => check.kind === "possible")
    .flatMap(({ intents }) => intents);
}

export function intentsToTakeBack(run: SimulationRun): ReadonlyArray<GameIntent> {
  const { state } = run.memory.room;
  const offered = intentsOffered(run);
  return RARELY_TAKEN_BACK.filter((type) => !run.typesTakenBack.includes(type)).flatMap((type) =>
    offered
      .filter((intent) => intent.type === type)
      .filter((intent) => apply(state, { ...intent, by: state.turn, receivedAt: run.now }).ok)
      .slice(0, 1),
  );
}
