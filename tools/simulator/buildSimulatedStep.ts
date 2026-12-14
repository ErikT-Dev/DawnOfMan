import { chooseRandomIntent } from "../../src/bots/chooseRandomIntent.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { ActionMessageParts } from "./ActionMessageParts.ts";
import { CHOICE_STEP_KINDS } from "./CHOICE_STEP_KINDS.ts";
import { choiceHostileStep } from "./choiceHostileStep.ts";
import type { ChoiceStepKind } from "./ChoiceStepKind.ts";
import { heldViewOf } from "./heldViewOf.ts";
import { intentStep } from "./intentStep.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { SimulatedStepKind } from "./SimulatedStepKind.ts";
import type { StepContext } from "./StepContext.ts";

function actionStep(context: StepContext, parts: ActionMessageParts, label: string): SimulatedStep {
  return intentStep(
    context,
    parts,
    chooseRandomIntent(heldViewOf(context, parts), context.rng),
    label,
  );
}

function otherSeat(context: StepContext): Seat {
  const others = context.seats.filter((seat) => seat !== context.actingSeat);
  return others[Math.floor(context.rng() * others.length)] ?? context.actingSeat;
}

function partsFor(context: StepContext, seat: Seat): ActionMessageParts {
  return {
    seat,
    token: context.tokenOf(seat),
    protocolVersion: PROTOCOL_VERSION,
    stateVersionShift: 0,
  };
}

function isChoiceStepKind(kind: SimulatedStepKind): kind is ChoiceStepKind {
  return CHOICE_STEP_KINDS.some((choiceKind) => choiceKind === kind);
}

function choiceStep(context: StepContext, kind: ChoiceStepKind): SimulatedStep {
  const turn = partsFor(context, context.actingSeat);
  return (
    choiceHostileStep(context, kind, turn, partsFor(context, otherSeat(context))) ??
    actionStep(context, turn, "")
  );
}

function hostileStep(
  context: StepContext,
  kind: Exclude<SimulatedStepKind, ChoiceStepKind>,
): SimulatedStep {
  const turn = partsFor(context, context.actingSeat);
  switch (kind) {
    case "out_of_turn":
      return actionStep(context, partsFor(context, otherSeat(context)), " (out of turn)");
    case "stale_state":
      return actionStep(context, { ...turn, stateVersionShift: -1 }, " (stale state)");
    case "forged_token":
      return actionStep(context, { ...turn, token: "forged-token" }, " (forged token)");
    case "wrong_protocol_version":
      return actionStep(
        context,
        { ...turn, protocolVersion: PROTOCOL_VERSION + 1 },
        " (wrong protocol)",
      );
    case "repeated_action_id": {
      const raw = context.lastActionMessages.get(context.actingSeat);
      return raw === undefined
        ? actionStep(context, turn, "")
        : {
            seat: context.actingSeat,
            raw,
            description: `seat ${String(context.actingSeat)} repeats its last message`,
          };
    }
    case "malformed":
      return { seat: context.actingSeat, raw: "{not json", description: "a malformed message" };
    case "resync": {
      const seat =
        context.seats[Math.floor(context.rng() * context.seats.length)] ?? context.actingSeat;
      const raw = JSON.stringify({
        type: "resync",
        protocolVersion: PROTOCOL_VERSION,
        token: context.tokenOf(seat),
      });
      return { seat, raw, description: `seat ${String(seat)} resync` };
    }
  }
}

export function buildSimulatedStep(
  context: StepContext,
  kind: SimulatedStepKind | "normal",
): SimulatedStep {
  if (kind === "normal") {
    return actionStep(context, partsFor(context, context.actingSeat), "");
  }
  return isChoiceStepKind(kind) ? choiceStep(context, kind) : hostileStep(context, kind);
}
