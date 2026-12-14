import type { AtOnlyIntentType } from "../shared/AtOnlyIntentType";
import { isAtOnlyIntent } from "../shared/isAtOnlyIntent";
import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { answerLoseUnit } from "./answerLoseUnit";
import { answerMakeRoom } from "./answerMakeRoom";
import { attackUnit } from "./attackUnit";
import { clearMarks } from "./clearMarks";
import { createHuman } from "./createHuman";
import { endTurn } from "./endTurn";
import { exhaustHex } from "./exhaustHex";
import type { GameAction } from "./GameAction";
import { forageHex } from "./forageHex";
import type { GameState } from "./GameState";
import { huntOnHex } from "./huntOnHex";
import { moveUnit } from "./moveUnit";
import { recoverHex } from "./recoverHex";
import { scoutHexes } from "./scoutHexes";
import { spendExperience } from "./spendExperience";
import { trainUnit } from "./trainUnit";
import { turnInfluenceIntoCraft } from "./turnInfluenceIntoCraft";

function applyWhileChoiceWaits(
  state: GameState,
  choice: WaitingChoice,
  action: GameAction,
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
  }
}

function applyAtOnlyAction(
  state: GameState,
  action: Extract<GameAction, { readonly type: AtOnlyIntentType }>,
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

function applyAction(state: GameState, action: GameAction): Result<GameState, ReasonCode> {
  if (isAtOnlyIntent(action)) {
    return applyAtOnlyAction(state, action);
  }
  switch (action.type) {
    case "move":
      return moveUnit(state, action);
    case "scout":
      return scoutHexes(state, action);
    case "create":
      return createHuman(state, action);
    case "forage":
      return forageHex(state, action);
    case "attack":
      return attackUnit(state, action);
    case "influence_to_craft":
      return turnInfluenceIntoCraft(state, action);
    case "spend_experience":
      return spendExperience(state, action);
    case "clear_marks":
      return clearMarks(state, action);
    case "make_room":
      return { ok: false, error: "invalid_choice" };
    case "end_turn":
      return { ok: true, value: endTurn(state) };
  }
}

export function apply(state: GameState, action: GameAction): Result<GameState, ReasonCode> {
  const choice = state.waitingChoice;
  if (action.by !== (choice === null ? state.turn : choice.by)) {
    return { ok: false, error: "not_your_turn" };
  }
  return choice === null ? applyAction(state, action) : applyWhileChoiceWaits(state, choice, action);
}
