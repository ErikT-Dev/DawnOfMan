import type { AtOnlyIntentType } from "../shared/AtOnlyIntentType";
import type { CardIntentType } from "../shared/CardIntentType";
import { isAtOnlyIntent } from "../shared/isAtOnlyIntent";
import { isCardIntent } from "../shared/isCardIntent";
import { isScoutingIntent } from "../shared/isScoutingIntent";
import { isSettlementIntent } from "../shared/isSettlementIntent";
import { isTraditionIntent } from "../shared/isTraditionIntent";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { SettlementIntentType } from "../shared/SettlementIntentType";
import type { TraditionIntentType } from "../shared/TraditionIntentType";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { adoptTradition } from "./adoptTradition";
import { answerEscape } from "./answerEscape";
import { answerLoseUnit } from "./answerLoseUnit";
import { answerMakeRoom } from "./answerMakeRoom";
import { applyScoutingAction } from "./applyScoutingAction";
import { attackUnit } from "./attackUnit";
import { buildSettlement } from "./buildSettlement";
import { changeOrder } from "./changeOrder";
import { chooseLater } from "./chooseLater";
import { clearMarks } from "./clearMarks";
import { closeMatch } from "./closeMatch";
import { continueMatch } from "./continueMatch";
import { createHuman } from "./createHuman";
import { discoverTechs } from "./discoverTechs";
import { domesticate } from "./domesticate";
import { endTurn } from "./endTurn";
import { endTurnClock } from "./endTurnClock";
import { exhaustHex } from "./exhaustHex";
import { forageHex } from "./forageHex";
import type { GameState } from "./GameState";
import { huntOnHex } from "./huntOnHex";
import { isHexInSight } from "./isHexInSight";
import { isOutOfTime } from "./isOutOfTime";
import { choiceDeadlineOf } from "./choiceDeadlineOf";
import { leaveMatch } from "./leaveMatch";
import { masterTarget } from "./masterTarget";
import { moveUnit } from "./moveUnit";
import { payForTech } from "./payForTech";
import type { GameAction } from "./GameAction";
import { placesNamedIn } from "./placesNamedIn";
import type { PlayerAction } from "./PlayerAction";
import { receiveSpiritGuidance } from "./receiveSpiritGuidance";
import { recoverHex } from "./recoverHex";
import { shareUnlockedPartsOfMeetingTribes } from "./shareUnlockedPartsOfMeetingTribes";
import { spendExperience } from "./spendExperience";
import { stealCard } from "./stealCard";
import { takeCard } from "./takeCard";
import { timeOutChoice } from "./timeOutChoice";
import { timeOutTurn } from "./timeOutTurn";
import { tradeWithTribe } from "./tradeWithTribe";
import { trainUnit } from "./trainUnit";
import type { TurnAction } from "./TurnAction";
import { turnInfluenceIntoCraft } from "./turnInfluenceIntoCraft";
import { undoLastAction } from "./undoLastAction";
import { useAbility } from "./useAbility";
import { withClocksSettled } from "./withClocksSettled";
import { withNextQueuedChoice } from "./withNextQueuedChoice";
import { withStrengthOfNewTechs } from "./withStrengthOfNewTechs";
import { withUndoRecorded } from "./withUndoRecorded";

function applyWhileChoiceWaits(
  state: GameState,
  choice: WaitingChoice,
  action: PlayerAction,
): Result<GameState, ReasonCode> {
  switch (choice.kind) {
    case "make_room":
      return action.type === "make_room"
        ? answerMakeRoom(state, choice, action)
        : { ok: false, error: "invalid_choice" };
    case "lose_unit":
      return action.type === "lose_unit"
        ? answerLoseUnit(state, action)
        : { ok: false, error: "invalid_choice" };
    case "escape":
      return action.type === "escape"
        ? answerEscape(state, choice, action)
        : { ok: false, error: "invalid_choice" };
  }
}

function isChoiceAnswer(
  action: PlayerAction,
): action is Extract<PlayerAction, { readonly type: "make_room" | "escape" }> {
  return action.type === "make_room" || action.type === "escape";
}

function applyAtOnlyAction(
  state: GameState,
  action: Extract<PlayerAction, { readonly type: AtOnlyIntentType }>,
): Result<GameState, ReasonCode> {
  switch (action.type) {
    case "train":
      return trainUnit(state, action);
    case "exhaust":
      return exhaustHex(state, action);
    case "recover":
      return recoverHex(state, action);
    case "hunt":
      return huntOnHex(state, action);
    case "lose_unit":
      return { ok: false, error: "invalid_choice" };
  }
}

function cardActionResult(
  state: GameState,
  action: Extract<PlayerAction, { readonly type: CardIntentType }>,
): Result<GameState, ReasonCode> {
  switch (action.type) {
    case "take_card":
      return takeCard(state, action);
    case "steal_card":
      return stealCard(state, action);
    case "discover":
      return discoverTechs(state, action);
    case "master":
      return masterTarget(state, action);
    case "use_ability":
      return useAbility(state, action);
    case "pay":
      return payForTech(state, action);
    case "choose_later":
      return chooseLater(state, action);
  }
}

function applyCardAction(
  state: GameState,
  action: Extract<PlayerAction, { readonly type: CardIntentType }>,
): Result<GameState, ReasonCode> {
  const applied = cardActionResult(state, action);
  return applied.ok ? { ok: true, value: withStrengthOfNewTechs(state, applied.value) } : applied;
}

type GroupedAction = Extract<
  PlayerAction,
  {
    readonly type: AtOnlyIntentType | CardIntentType | SettlementIntentType | TraditionIntentType;
  }
>;

function isGroupedAction(action: PlayerAction): action is GroupedAction {
  return (
    isAtOnlyIntent(action) ||
    isCardIntent(action) ||
    isSettlementIntent(action) ||
    isTraditionIntent(action)
  );
}

function applyGroupedAction(state: GameState, action: GroupedAction): Result<GameState, ReasonCode> {
  if (isAtOnlyIntent(action)) {
    return applyAtOnlyAction(state, action);
  }
  if (isCardIntent(action)) {
    return applyCardAction(state, action);
  }
  if (isTraditionIntent(action)) {
    return action.type === "adopt_tradition"
      ? adoptTradition(state, action)
      : receiveSpiritGuidance(state, action);
  }
  return action.type === "domesticate" ? domesticate(state, action) : buildSettlement(state, action);
}

function applyAction(state: GameState, action: TurnAction): Result<GameState, ReasonCode> {
  if (isGroupedAction(action)) {
    return applyGroupedAction(state, action);
  }
  if (isChoiceAnswer(action)) {
    return { ok: false, error: "invalid_choice" };
  }
  if (isScoutingIntent(action)) {
    return applyScoutingAction(state, action);
  }
  switch (action.type) {
    case "move":
      return moveUnit(state, action);
    case "create":
      return createHuman(state, action);
    case "forage":
      return forageHex(state, action);
    case "attack":
      return attackUnit(state, action);
    case "trade":
      return tradeWithTribe(state, action);
    case "influence_to_craft":
      return turnInfluenceIntoCraft(state, action);
    case "spend_experience":
      return spendExperience(state, action);
    case "clear_marks":
      return clearMarks(state, action);
    case "end_turn":
      return { ok: true, value: endTurn(endTurnClock(state, action.receivedAt)) };
  }
}

function applyActionOrAnswer(state: GameState, action: TurnAction): Result<GameState, ReasonCode> {
  const choice = state.waitingChoice;
  if (action.by !== (choice === null ? state.turn : choice.by)) {
    return { ok: false, error: "not_your_turn" };
  }
  if (placesNamedIn(action).some((place) => !isHexInSight(state.hexes, place))) {
    return { ok: false, error: "hex_face_down" };
  }
  if (choice === null) {
    return state.scouting === null || isScoutingIntent(action)
      ? applyAction(state, action)
      : { ok: false, error: "choice_waiting" };
  }
  const answered = applyWhileChoiceWaits(state, choice, action);
  return answered.ok ? { ok: true, value: withNextQueuedChoice(answered.value) } : answered;
}

function withMeetingsAndUndo(
  before: GameState,
  after: GameState,
  { type }: GameAction,
): Result<GameState, ReasonCode> {
  return {
    ok: true,
    value: withUndoRecorded(before, shareUnlockedPartsOfMeetingTribes(after), type),
  };
}

export function apply(state: GameState, action: GameAction): Result<GameState, ReasonCode> {
  if (state.winners !== null) {
    return { ok: false, error: "game_over" };
  }
  if (action.type === "continue_match") {
    return { ok: true, value: continueMatch(state, action.receivedAt) };
  }
  if (action.type === "leave_match") {
    return withMeetingsAndUndo(state, leaveMatch(state, action), action);
  }
  if (state.closedAt !== null) {
    throw new Error(`a closed match takes no ${action.type}`);
  }
  if (action.type === "close_match") {
    return { ok: true, value: closeMatch(state, action.receivedAt) };
  }
  if (action.type === "time_out") {
    const timedOut = choiceDeadlineOf(state) === null ? timeOutTurn(state, action) : timeOutChoice(state, action);
    return withMeetingsAndUndo(state, timedOut, action);
  }
  if (action.type === "change_order") {
    return changeOrder(state, action);
  }
  if (isOutOfTime(state, action.by, action.receivedAt)) {
    return { ok: false, error: "out_of_time" };
  }
  if (action.type === "undo") {
    return undoLastAction(state, action.by);
  }
  const applied = applyActionOrAnswer(state, action);
  return applied.ok
    ? withMeetingsAndUndo(
        state,
        withClocksSettled(state, applied.value, action.receivedAt),
        action,
      )
    : applied;
}
