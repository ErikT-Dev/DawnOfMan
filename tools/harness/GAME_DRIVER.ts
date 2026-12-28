import type { ScenarioDriver } from "../../kit/tools/harness-runner/ScenarioDriver.ts";
import { GAME_STEP_ACTIONS } from "./GAME_STEP_ACTIONS.ts";
import { startGameSession } from "./startGameSession.ts";
import { unhandledGameGivenValues } from "./unhandledGameGivenValues.ts";

export const GAME_DRIVER: ScenarioDriver = {
  name: "game",
  givenFields: new Set([
    "players",
    "seed",
    "round",
    "turn",
    "hexes",
    "tribes",
    "deck_in_play",
    "card_row",
    "decks",
    "cards_taken",
    "discards",
    "events",
    "event_deck",
    "clock",
    "away",
  ]),
  steps: new Set([...GAME_STEP_ACTIONS, "wait"]),
  thenFields: new Set([
    "rejected",
    "round",
    "turn",
    "pending",
    "tribes",
    "hexes",
    "face_up_hexes",
    "view",
    "deck_in_play",
    "cards_taken",
    "decks",
    "card_row",
    "discards",
    "events",
    "event_deck",
    "game_over",
    "winners",
    "log",
  ]),
  nestedFields: new Map([["given.hexes", new Set(["at", "hex", "face_down", "exhausted_by", "recovered"])]]),
  unhandledGivenValues: unhandledGameGivenValues,
  startSession: startGameSession,
};
