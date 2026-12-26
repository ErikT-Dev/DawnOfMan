import type { AtOnlyIntentType } from "../../src/shared/AtOnlyIntentType.ts";
import type { CardIntentType } from "../../src/shared/CardIntentType.ts";
import type { ConquestChoice } from "../../src/shared/ConquestChoice.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";
import { isAtOnlyIntent } from "../../src/shared/isAtOnlyIntent.ts";
import { isCardIntent } from "../../src/shared/isCardIntent.ts";
import { isScoutingIntent } from "../../src/shared/isScoutingIntent.ts";
import { isSettlementIntent } from "../../src/shared/isSettlementIntent.ts";
import { isTraditionIntent } from "../../src/shared/isTraditionIntent.ts";
import { isTypeOnlyIntent } from "../../src/shared/isTypeOnlyIntent.ts";
import type { MasterTarget } from "../../src/shared/MasterTarget.ts";
import type { Resource } from "../../src/shared/Resource.ts";
import type { ScoutingIntentType } from "../../src/shared/ScoutingIntentType.ts";
import type { SettlementIntentType } from "../../src/shared/SettlementIntentType.ts";
import type { TraditionIntentType } from "../../src/shared/TraditionIntentType.ts";
import type { ActionMessageParts } from "./ActionMessageParts.ts";
import { heldViewOf } from "./heldViewOf.ts";
import type { SimulatedStep } from "./SimulatedStep.ts";
import type { StepContext } from "./StepContext.ts";

function givingUp(makeRoom: Resource | undefined): string {
  return makeRoom === undefined ? "" : ` giving up ${makeRoom}`;
}

function conquering(settlement: ConquestChoice | undefined): string {
  return settlement === undefined ? "" : ` to ${settlement} the settlement`;
}

function masterTargetText(target: MasterTarget): string {
  switch (target.kind) {
    case "tech":
      return target.tech;
    case "card":
      return `card ${String(target.card)}`;
    case "age":
      return `age ${String(target.age)}`;
  }
}

function describeCardIntent(
  intent: Extract<GameIntent, { readonly type: CardIntentType }>,
): string {
  switch (intent.type) {
    case "take_card":
    case "steal_card":
      return `${intent.type} ${String(intent.card)}${givingUp(intent.makeRoom)}`;
    case "discover":
      return `discover ${intent.techs.join(" and ")}`;
    case "master":
      return `master ${masterTargetText(intent.target)}`;
    case "use_ability":
      return `use_ability ${intent.tech}${intent.unit === undefined ? "" : ` with ${intent.unit}`}${
        intent.choice === undefined ? "" : ` for ${intent.choice}`
      }${givingUp(intent.makeRoom)}`;
    case "pay":
      return `pay ${intent.tech}`;
    case "choose_later":
      return `choose_later ${intent.tech} copying ${intent.choice}`;
  }
}

type HexIntent = Extract<
  GameIntent,
  {
    readonly type:
      AtOnlyIntentType | ScoutingIntentType | SettlementIntentType | TraditionIntentType;
  }
>;

function isHexIntent(intent: GameIntent): intent is HexIntent {
  return (
    isAtOnlyIntent(intent) ||
    isScoutingIntent(intent) ||
    isSettlementIntent(intent) ||
    isTraditionIntent(intent)
  );
}

function describeTraditionIntent(
  intent: Extract<GameIntent, { readonly type: TraditionIntentType }>,
): string {
  if (intent.type === "receive_spirit_guidance") {
    return `receive_spirit_guidance ${String(intent.number)}`;
  }
  return `adopt_tradition ${intent.tradition}${intent.at === undefined ? "" : ` at ${intent.at}`}`;
}

function describeHexIntent(intent: HexIntent): string {
  if (isTraditionIntent(intent)) {
    return describeTraditionIntent(intent);
  }
  if (isScoutingIntent(intent)) {
    return describeScoutingIntent(intent);
  }
  if (!isSettlementIntent(intent)) {
    return `${intent.type} at ${intent.at}`;
  }
  if (intent.type === "domesticate") {
    return `domesticate ${intent.kind} at ${intent.at} from ${intent.unit}`;
  }
  const level = intent.type === "rebuild" ? ` ${intent.level}` : "";
  return `${intent.type}${level} at ${intent.at} helped from ${intent.helper}`;
}

function describeScoutingIntent(
  intent: Extract<GameIntent, { readonly type: ScoutingIntentType }>,
): string {
  switch (intent.type) {
    case "start_scouting":
      return `start_scouting from ${intent.unit} at ${intent.at}`;
    case "uncover":
      return `uncover ${intent.at}`;
    case "finish_scouting":
      return `finish_scouting${intent.moveTo === undefined ? "" : ` moving to ${intent.moveTo}`}`;
  }
}

function describeIntent(intent: GameIntent): string {
  if (isHexIntent(intent)) {
    return describeHexIntent(intent);
  }
  if (isTypeOnlyIntent(intent)) {
    return intent.type;
  }
  if (isCardIntent(intent)) {
    return describeCardIntent(intent);
  }
  switch (intent.type) {
    case "move":
      return `move ${intent.from} to ${intent.to}`;
    case "scout":
      return `scout from ${intent.unit} turning up ${intent.reveal.join(" and ")}${
        intent.moveTo === undefined ? "" : ` moving to ${intent.moveTo}`
      }`;
    case "attack":
      return `attack ${intent.from} to ${intent.to}${conquering(intent.settlement)}${givingUp(intent.makeRoom)}`;
    case "trade":
      return `trade with seat ${String(intent.with)} for ${intent.gain}`;
    case "create":
      return `create at ${intent.at} from ${intent.parents.join(" and ")}`;
    case "forage":
      return `forage at ${intent.at}${givingUp(intent.makeRoom)}`;
    case "spend_experience":
      return `spend_experience on box ${String(intent.box)}${givingUp(intent.makeRoom)}`;
    case "make_room":
      return `make_room${givingUp(intent.makeRoom)}`;
    case "escape":
      return `escape through ${intent.path.join(" and ")}`;
  }
}

export function intentStep(
  context: StepContext,
  parts: ActionMessageParts,
  intent: GameIntent,
  label: string,
): SimulatedStep {
  const raw = JSON.stringify({
    ...intent,
    protocolVersion: parts.protocolVersion,
    token: parts.token,
    actionId: `step-${String(context.stepNumber)}`,
    stateVersion: heldViewOf(context, parts).stateVersion + parts.stateVersionShift,
  });
  return {
    seat: parts.seat,
    raw,
    description: `seat ${String(parts.seat)} ${describeIntent(intent)}${label}`,
  };
}
