import { chooseRandomIntent } from "../../src/bots/chooseRandomIntent.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import type { Seat } from "../../src/shared/Seat.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { SimulatedStepKind } from "./SimulatedStepKind.ts";
import type { StepContext } from "./StepContext.ts";

type ActionMessageParts = {
  readonly seat: Seat;
  readonly token: string;
  readonly protocolVersion: number;
  readonly stateVersionShift: number;
};

function describeIntent(intent: GameIntent): string {
  switch (intent.type) {
    case "move":
      return `move ${intent.from} to ${intent.to}`;
    case "scout":
      return `scout from ${intent.unit} turning up ${intent.reveal.join(" and ")}${
        intent.moveTo === undefined ? "" : ` moving to ${intent.moveTo}`
      }`;
    case "influence_to_craft":
      return "influence_to_craft";
    case "spend_experience":
      return `spend_experience on box ${String(intent.box)}${
        intent.makeRoom === undefined ? "" : ` giving up ${intent.makeRoom}`
      }`;
    case "clear_marks":
      return "clear_marks";
    case "make_room":
      return `make_room${intent.makeRoom === undefined ? "" : ` giving up ${intent.makeRoom}`}`;
    case "lose_unit":
      return `lose_unit at ${intent.at}`;
    case "end_turn":
      return "end_turn";
  }
}

function actionStep(context: StepContext, parts: ActionMessageParts, label: string): SimulatedStep {
  const view = context.heldViews.get(parts.seat);
  if (view === undefined) {
    throw new Error(`seat ${String(parts.seat)} holds no view`);
  }
  const intent = chooseRandomIntent(view, context.rng);
  const raw = JSON.stringify({
    ...intent,
    protocolVersion: parts.protocolVersion,
    token: parts.token,
    actionId: `step-${String(context.stepNumber)}`,
    stateVersion: view.stateVersion + parts.stateVersionShift,
  });
  return {
    seat: parts.seat,
    raw,
    description: `seat ${String(parts.seat)} ${describeIntent(intent)}${label}`,
  };
}

function otherSeat(context: StepContext): Seat {
  const others = context.seats.filter((seat) => seat !== context.turn);
  return others[Math.floor(context.rng() * others.length)] ?? context.turn;
}

function partsFor(context: StepContext, seat: Seat): ActionMessageParts {
  return {
    seat,
    token: context.tokenOf(seat),
    protocolVersion: PROTOCOL_VERSION,
    stateVersionShift: 0,
  };
}

function hostileStep(context: StepContext, kind: SimulatedStepKind): SimulatedStep {
  const turn = partsFor(context, context.turn);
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
      const raw = context.lastActionMessages.get(context.turn);
      return raw === undefined
        ? actionStep(context, turn, "")
        : {
            seat: context.turn,
            raw,
            description: `seat ${String(context.turn)} repeats its last message`,
          };
    }
    case "malformed":
      return { seat: context.turn, raw: "{not json", description: "a malformed message" };
    case "resync": {
      const seat = context.seats[Math.floor(context.rng() * context.seats.length)] ?? context.turn;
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
  return kind === "normal"
    ? actionStep(context, partsFor(context, context.turn), "")
    : hostileStep(context, kind);
}
