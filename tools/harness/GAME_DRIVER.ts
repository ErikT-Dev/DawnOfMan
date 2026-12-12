import type { ScenarioDriver } from "../../kit/tools/harness-runner/ScenarioDriver.ts";
import { startGameSession } from "./startGameSession.ts";
import { unhandledGameGivenValues } from "./unhandledGameGivenValues.ts";

export const GAME_DRIVER: ScenarioDriver = {
  name: "game",
  givenFields: new Set(["players", "seed", "round", "turn", "hexes", "tribes"]),
  steps: new Set(["move", "end_turn", "resync"]),
  thenFields: new Set(["rejected", "round", "turn", "tribes", "view"]),
  nestedFields: new Map([["given.hexes", new Set(["at", "hex", "face_down"])]]),
  unhandledGivenValues: unhandledGameGivenValues,
  startSession: startGameSession,
};
