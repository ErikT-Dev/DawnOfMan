import { AT_ONLY_INTENT_TYPES } from "../../src/shared/AT_ONLY_INTENT_TYPES.ts";
import type { AtOnlyIntentType } from "../../src/shared/AtOnlyIntentType.ts";
import { CARD_INTENT_TYPES } from "../../src/shared/CARD_INTENT_TYPES.ts";
import type { CardIntentType } from "../../src/shared/CardIntentType.ts";
import { PROTOCOL_VERSION } from "../../src/shared/PROTOCOL_VERSION.ts";
import { SCOUTING_INTENT_TYPES } from "../../src/shared/SCOUTING_INTENT_TYPES.ts";
import type { ScoutingIntentType } from "../../src/shared/ScoutingIntentType.ts";
import { SETTLEMENT_INTENT_TYPES } from "../../src/shared/SETTLEMENT_INTENT_TYPES.ts";
import type { SettlementIntentType } from "../../src/shared/SettlementIntentType.ts";
import { TRADITION_INTENT_TYPES } from "../../src/shared/TRADITION_INTENT_TYPES.ts";
import type { TraditionIntentType } from "../../src/shared/TraditionIntentType.ts";
import { TYPE_ONLY_INTENT_TYPES } from "../../src/shared/TYPE_ONLY_INTENT_TYPES.ts";
import type { TypeOnlyIntentType } from "../../src/shared/TypeOnlyIntentType.ts";
import type { GameStep } from "./GameStep.ts";
import type { MessageSender } from "./MessageSender.ts";

const PROTOCOL_VERSIONS = {
  current: PROTOCOL_VERSION,
  old: PROTOCOL_VERSION - 1,
  unknown: PROTOCOL_VERSION + 1000,
} as const;

function isAtOnlyStep(action: GameStep["action"]): action is AtOnlyIntentType {
  return AT_ONLY_INTENT_TYPES.some((type) => type === action);
}

function isTypeOnlyStep(action: GameStep["action"]): action is TypeOnlyIntentType {
  return TYPE_ONLY_INTENT_TYPES.some((type) => type === action);
}

function isCardStep(action: GameStep["action"]): action is CardIntentType {
  return CARD_INTENT_TYPES.some((type) => type === action);
}

function isSettlementStep(action: GameStep["action"]): action is SettlementIntentType {
  return SETTLEMENT_INTENT_TYPES.some((type) => type === action);
}

function isTraditionStep(action: GameStep["action"]): action is TraditionIntentType {
  return TRADITION_INTENT_TYPES.some((type) => type === action);
}

function isScoutingStep(action: GameStep["action"]): action is ScoutingIntentType {
  return SCOUTING_INTENT_TYPES.some((type) => type === action);
}

function isHexStep(
  action: GameStep["action"],
): action is AtOnlyIntentType | ScoutingIntentType | SettlementIntentType | TraditionIntentType {
  return (
    isAtOnlyStep(action) ||
    isScoutingStep(action) ||
    isSettlementStep(action) ||
    isTraditionStep(action)
  );
}

function isChoiceStep(action: GameStep["action"]): action is "make_room" | "escape" {
  return action === "make_room" || action === "escape";
}

function choiceFieldsOf(step: GameStep): Readonly<Record<string, unknown>> {
  return step.action === "escape" ? { path: step.path } : { makeRoom: step.make_room };
}

function masterTargetOf(step: GameStep): Readonly<Record<string, unknown>> {
  if (step.tech !== undefined) {
    return { kind: "tech", tech: step.tech };
  }
  return step.age === undefined ? { kind: "card", card: step.card } : { kind: "age", age: step.age };
}

function cardFieldsOf(step: GameStep, action: CardIntentType): Readonly<Record<string, unknown>> {
  switch (action) {
    case "master":
      return { target: masterTargetOf(step) };
    case "discover":
      return { techs: step.techs, choices: step.choices };
    case "use_ability":
      return {
        tech: step.tech,
        unit: step.unit,
        at: step.at,
        choice: step.choice,
        makeRoom: step.make_room,
      };
    case "pay":
      return { tech: step.tech };
    case "choose_later":
      return { tech: step.tech, choice: step.choice };
    case "take_card":
    case "steal_card":
      return { card: step.card, makeRoom: step.make_room };
  }
}

function actionFieldsOf(step: GameStep, sender: MessageSender): Readonly<Record<string, unknown>> {
  const stateVersion =
    step.state_version === "old" ? sender.stateVersion - 1 : sender.stateVersion;
  const envelope = { actionId: sender.actionId, stateVersion };
  const { action } = step;
  if (isHexStep(action)) {
    return {
      ...envelope,
      at: step.at,
      helper: step.helper,
      level: step.level,
      kind: step.kind,
      unit: step.unit,
      moveTo: step.move_to,
      tradition: step.tradition,
      number: step.number,
    };
  }
  if (isTypeOnlyStep(action)) {
    return envelope;
  }
  if (isCardStep(action)) {
    return { ...envelope, ...cardFieldsOf(step, action) };
  }
  if (isChoiceStep(action)) {
    return { ...envelope, ...choiceFieldsOf(step) };
  }
  switch (action) {
    case "move":
      return { ...envelope, from: step.from, to: step.to };
    case "scout":
      return { ...envelope, unit: step.unit, reveal: step.reveal, moveTo: step.move_to };
    case "create":
      return { ...envelope, parents: step.parents, at: step.at };
    case "attack":
      return {
        ...envelope,
        from: step.from,
        to: step.to,
        makeRoom: step.make_room,
        settlement: step.settlement,
        choice: step.choice,
      };
    case "trade":
      return {
        ...envelope,
        with: step.with,
        gain: step.gain,
        resources: step.resources,
        makeRoom: step.make_room,
      };
    case "forage":
      return { ...envelope, at: step.at, makeRoom: step.make_room, choice: step.choice };
    case "spend_experience":
      return { ...envelope, box: step.box, makeRoom: step.make_room };
    case "resync":
      return {};
  }
}

export function clientMessageForStep(step: GameStep, sender: MessageSender): string {
  if (step.raw !== undefined) {
    return step.raw;
  }
  return JSON.stringify({
    type: step.action,
    protocolVersion: PROTOCOL_VERSIONS[step.protocol_version],
    token: sender.token,
    ...actionFieldsOf(step, sender),
  });
}
