import type { ScenarioDriver } from "../../kit/tools/harness-runner/ScenarioDriver.ts";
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
    "card_row",
    "discards",
    "events",
  ]),
  steps: new Set([
    "move",
    "scout",
    "create",
    "train",
    "forage",
    "exhaust",
    "recover",
    "influence_to_craft",
    "spend_experience",
    "clear_marks",
    "make_room",
    "lose_unit",
    "end_turn",
    "resync",
  ]),
  thenFields: new Set([
    "rejected",
    "round",
    "turn",
    "pending",
    "tribes",
    "hexes",
    "view",
    "deck_in_play",
    "cards_taken",
    "decks",
  ]),
  nestedFields: new Map([["given.hexes", new Set(["at", "hex", "face_down", "exhausted_by", "recovered"])]]),
  unhandledGivenValues: unhandledGameGivenValues,
  startSession: startGameSession,
};
