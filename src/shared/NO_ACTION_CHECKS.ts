import type { ActionCheck } from "./ActionCheck";
import type { ActionChecks } from "./ActionChecks";

const GAME_OVER: ActionCheck = { kind: "refused", reason: "game_over" };

export const NO_ACTION_CHECKS: ActionChecks = {
  units: [],
  exhaust: GAME_OVER,
  recover: GAME_OVER,
  endTurn: GAME_OVER,
  undo: GAME_OVER,
  takeCards: [],
  stealCards: [],
  discover: GAME_OVER,
  master: GAME_OVER,
  traditions: [],
  spiritGuidances: [],
  influenceToCraft: GAME_OVER,
  experienceBoxes: [],
  clearMarks: GAME_OVER,
  trades: [],
  abilities: [],
};
