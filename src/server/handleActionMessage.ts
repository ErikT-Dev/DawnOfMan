import { apply } from "../rules/apply";
import { isOutOfTime } from "../rules/isOutOfTime";
import type { ActionId } from "../shared/ActionId";
import type { ActionMessage } from "../shared/ActionMessage";
import type { AtOnlyIntentType } from "../shared/AtOnlyIntentType";
import type { CardIntentType } from "../shared/CardIntentType";
import type { ConquestChoice } from "../shared/ConquestChoice";
import type { GameIntent } from "../shared/GameIntent";
import { isAtOnlyIntent } from "../shared/isAtOnlyIntent";
import { isCardIntent } from "../shared/isCardIntent";
import { isScoutingIntent } from "../shared/isScoutingIntent";
import { isSettlementIntent } from "../shared/isSettlementIntent";
import { isTraditionIntent } from "../shared/isTraditionIntent";
import { isTypeOnlyIntent } from "../shared/isTypeOnlyIntent";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Resource } from "../shared/Resource";
import type { ScoutingIntentType } from "../shared/ScoutingIntentType";
import type { Seat } from "../shared/Seat";
import type { SettlementIntentType } from "../shared/SettlementIntentType";
import type { TraditionIntentType } from "../shared/TraditionIntentType";
import type { ServerMessage } from "../shared/ServerMessage";
import type { TypeOnlyIntentType } from "../shared/TypeOnlyIntentType";
import { acceptAction } from "./acceptAction";
import { acceptedMessage } from "./acceptedMessage";
import { actionsTodayIn } from "./actionsTodayIn";
import { rejectedMessage } from "./rejectedMessage";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";
import type { RoomPlayer } from "./RoomPlayer";
import { scoutingIntentOf } from "./scoutingIntentOf";
import { withActionCounted } from "./withActionCounted";

const ACCEPTED_AT_THE_LIMIT: ReadonlyArray<ActionMessage["type"]> = [
  "end_turn",
  "make_room",
  "lose_unit",
  "escape",
  "uncover",
  "finish_scouting",
];

function earlierReply(room: RoomMatch, seat: Seat, actionId: ActionId): ServerMessage | undefined {
  const isAccepted = room.actionLog.some(
    (logged) => logged.action.by === seat && logged.actionId === actionId,
  );
  if (isAccepted) {
    return acceptedMessage(actionId);
  }
  const rejected = room.rejectedActions.find(
    (candidate) => candidate.seat === seat && candidate.actionId === actionId,
  );
  return rejected === undefined ? undefined : rejectedMessage(actionId, rejected.reason);
}

function madeRoomWith(makeRoom: Resource | undefined): { readonly makeRoom?: Resource } {
  return makeRoom === undefined ? {} : { makeRoom };
}

function conqueredWith(settlement: ConquestChoice | undefined): {
  readonly settlement?: ConquestChoice;
} {
  return settlement === undefined ? {} : { settlement };
}

function chosenWith(choice: string | undefined): { readonly choice?: string } {
  return choice === undefined ? {} : { choice };
}

function takenResourcesWith(resources: ReadonlyArray<Resource> | undefined): {
  readonly resources?: ReadonlyArray<Resource>;
} {
  return resources === undefined ? {} : { resources };
}

function cardIntentOf(
  message: Extract<ActionMessage, { readonly type: CardIntentType }>,
): GameIntent {
  switch (message.type) {
    case "take_card":
    case "steal_card":
      return { type: message.type, card: message.card, ...madeRoomWith(message.makeRoom) };
    case "discover":
      return {
        type: "discover",
        techs: [...message.techs],
        ...(message.choices === undefined ? {} : { choices: { ...message.choices } }),
      };
    case "master":
      return { type: "master", target: { ...message.target } };
    case "use_ability":
      return {
        type: "use_ability",
        tech: message.tech,
        ...(message.unit === undefined ? {} : { unit: message.unit }),
        ...(message.at === undefined ? {} : { at: message.at }),
        ...chosenWith(message.choice),
        ...madeRoomWith(message.makeRoom),
      };
    case "pay":
      return { type: "pay", tech: message.tech };
    case "choose_later":
      return { type: "choose_later", tech: message.tech, choice: message.choice };
  }
}

function settlementIntentOf(
  message: Extract<ActionMessage, { readonly type: SettlementIntentType }>,
): GameIntent {
  switch (message.type) {
    case "build":
    case "upgrade":
      return { type: message.type, at: message.at, helper: message.helper };
    case "rebuild":
      return { type: "rebuild", at: message.at, helper: message.helper, level: message.level };
    case "domesticate":
      return { type: "domesticate", kind: message.kind, unit: message.unit, at: message.at };
  }
}

function traditionIntentOf(
  message: Extract<ActionMessage, { readonly type: TraditionIntentType }>,
): GameIntent {
  if (message.type === "receive_spirit_guidance") {
    return { type: "receive_spirit_guidance", number: message.number };
  }
  return {
    type: "adopt_tradition",
    tradition: message.tradition,
    ...(message.at === undefined ? {} : { at: message.at }),
  };
}

type GroupedMessage = Extract<
  ActionMessage,
  {
    readonly type:
      | AtOnlyIntentType
      | TypeOnlyIntentType
      | CardIntentType
      | ScoutingIntentType
      | SettlementIntentType
      | TraditionIntentType;
  }
>;

function isGroupedMessage(message: ActionMessage): message is GroupedMessage {
  return (
    isAtOnlyIntent(message) ||
    isTypeOnlyIntent(message) ||
    isCardIntent(message) ||
    isScoutingIntent(message) ||
    isSettlementIntent(message) ||
    isTraditionIntent(message)
  );
}

function groupedIntentOf(message: GroupedMessage): GameIntent {
  if (isAtOnlyIntent(message)) {
    return { type: message.type, at: message.at };
  }
  if (isTypeOnlyIntent(message)) {
    return { type: message.type };
  }
  if (isCardIntent(message)) {
    return cardIntentOf(message);
  }
  if (isScoutingIntent(message)) {
    return scoutingIntentOf(message);
  }
  if (isTraditionIntent(message)) {
    return traditionIntentOf(message);
  }
  return settlementIntentOf(message);
}

function intentOf(message: ActionMessage): GameIntent {
  if (isGroupedMessage(message)) {
    return groupedIntentOf(message);
  }
  switch (message.type) {
    case "move":
      return { type: "move", from: message.from, to: message.to };
    case "scout":
      return {
        type: "scout",
        unit: message.unit,
        reveal: [...message.reveal],
        ...(message.moveTo === undefined ? {} : { moveTo: message.moveTo }),
      };
    case "create":
      return { type: "create", parents: message.parents, at: message.at };
    case "attack":
      return {
        type: "attack",
        from: message.from,
        to: message.to,
        ...madeRoomWith(message.makeRoom),
        ...conqueredWith(message.settlement),
        ...chosenWith(message.choice),
      };
    case "trade":
      return {
        type: "trade",
        with: message.with,
        gain: message.gain,
        ...takenResourcesWith(message.resources),
        ...madeRoomWith(message.makeRoom),
      };
    case "forage":
      return {
        type: "forage",
        at: message.at,
        ...madeRoomWith(message.makeRoom),
        ...chosenWith(message.choice),
      };
    case "spend_experience":
      return {
        type: "spend_experience",
        box: message.box,
        ...madeRoomWith(message.makeRoom),
      };
    case "make_room":
      return {
        type: "make_room",
        ...madeRoomWith(message.makeRoom),
      };
    case "escape":
      return { type: "escape", path: message.path };
  }
}

function rejectAction(
  room: RoomMatch,
  seat: Seat,
  actionId: ActionId,
  reason: ReasonCode,
): RoomMessageOutcome {
  return {
    room: { ...room, rejectedActions: [...room.rejectedActions, { seat, actionId, reason }] },
    reply: rejectedMessage(actionId, reason),
    views: [],
    accepted: null,
  };
}

export function handleActionMessage(
  room: RoomMatch,
  player: RoomPlayer,
  message: ActionMessage,
  receivedAt: number,
  actionsPerDay: number,
): RoomMessageOutcome {
  const earlier = earlierReply(room, player.seat, message.actionId);
  if (earlier !== undefined) {
    return { room, reply: earlier, views: [], accepted: null };
  }
  if (isOutOfTime(room.state, player.seat, receivedAt)) {
    return rejectAction(room, player.seat, message.actionId, "out_of_time");
  }
  if (message.stateVersion !== player.stateVersion) {
    return rejectAction(room, player.seat, message.actionId, "stale_state");
  }
  const isAtLimit = actionsTodayIn(room.dayActions, player.account, receivedAt) >= actionsPerDay;
  if (isAtLimit && !ACCEPTED_AT_THE_LIMIT.includes(message.type)) {
    return rejectAction(room, player.seat, message.actionId, "daily_limit_reached");
  }
  const action = { ...intentOf(message), by: player.seat, receivedAt };
  const result = apply(room.state, action);
  return result.ok
    ? acceptAction(
        withActionCounted(room, player.account, receivedAt),
        { actionId: message.actionId, action },
        result.value,
      )
    : rejectAction(room, player.seat, message.actionId, result.error);
}
