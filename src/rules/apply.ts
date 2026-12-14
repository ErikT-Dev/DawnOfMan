import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { WaitingChoice } from "../shared/WaitingChoice";
import { answerLoseUnit } from "./answerLoseUnit";
import { answerMakeRoom } from "./answerMakeRoom";
import { clearMarks } from "./clearMarks";
import { createHuman } from "./createHuman";
import { endTurn } from "./endTurn";
import type { GameAction } from "./GameAction";
import { forageHex } from "./forageHex";
import type { GameState } from "./GameState";
import { moveUnit } from "./moveUnit";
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

export function apply(state: GameState, action: GameAction): Result<GameState, ReasonCode> {
  if (action.by !== state.turn) {
    return { ok: false, error: "not_your_turn" };
  }
  if (state.waitingChoice !== null) {
    return applyWhileChoiceWaits(state, state.waitingChoice, action);
  }
  switch (action.type) {
    case "move":
      return moveUnit(state, action);
    case "scout":
      return scoutHexes(state, action);
    case "create":
      return createHuman(state, action);
    case "train":
      return trainUnit(state, action);
    case "forage":
      return forageHex(state, action);
    case "influence_to_craft":
      return turnInfluenceIntoCraft(state, action);
    case "spend_experience":
      return spendExperience(state, action);
    case "clear_marks":
      return clearMarks(state, action);
    case "make_room":
    case "lose_unit":
      return { ok: false, error: "invalid_choice" };
    case "end_turn":
      return { ok: true, value: endTurn(state) };
  }
}
