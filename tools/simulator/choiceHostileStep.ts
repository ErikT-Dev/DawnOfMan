import type { GameIntent } from "../../src/shared/GameIntent.ts";
import type { PlayerView } from "../../src/shared/PlayerView.ts";
import { RESOURCES } from "../../src/shared/RESOURCES.ts";
import type { TribeView } from "../../src/shared/TribeView.ts";
import type { ActionMessageParts } from "./ActionMessageParts.ts";
import type { ChoiceStepKind } from "./ChoiceStepKind.ts";
import { heldViewOf } from "./heldViewOf.ts";
import { intentStep } from "./intentStep.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { StepContext } from "./StepContext.ts";

function tribeOf(view: PlayerView, parts: ActionMessageParts): TribeView | undefined {
  return view.tribes.find((tribe) => tribe.seat === parts.seat);
}

function hostileIntent(
  kind: ChoiceStepKind,
  turnView: PlayerView,
  turnTribe: TribeView | undefined,
): GameIntent | undefined {
  switch (kind) {
    case "box_already_marked": {
      const box = turnTribe?.markedBoxes[0];
      return box === undefined ? undefined : { type: "spend_experience", box };
    }
    case "make_room_not_held": {
      const makeRoom = RESOURCES.find((resource) => turnTribe?.resources[resource] === 0);
      return makeRoom === undefined ? undefined : { type: "make_room", makeRoom };
    }
    case "lose_unit_by_other_seat": {
      const unit = turnTribe?.units[0];
      return unit === undefined ? undefined : { type: "lose_unit", at: unit.at };
    }
    case "lose_unit_without_unit": {
      const ownPlaces = turnTribe?.units.map(({ at }) => at) ?? [];
      const hex = turnView.hexes.find(({ at }) => !ownPlaces.includes(at));
      return hex === undefined ? undefined : { type: "lose_unit", at: hex.at };
    }
  }
}

export function choiceHostileStep(
  context: StepContext,
  kind: ChoiceStepKind,
  turn: ActionMessageParts,
  other: ActionMessageParts,
): SimulatedStep | undefined {
  const turnView = heldViewOf(context, turn);
  const intent = hostileIntent(kind, turnView, tribeOf(turnView, turn));
  if (intent === undefined) {
    return undefined;
  }
  return kind === "lose_unit_by_other_seat"
    ? intentStep(context, other, intent, " (for another seat)")
    : intentStep(context, turn, intent, ` (${kind.replaceAll("_", " ")})`);
}
