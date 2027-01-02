import * as v from "valibot";
import { PLAYER_COUNTS } from "../../src/rules/PLAYER_COUNTS.ts";
import { SIMULATED_STARTS } from "./SIMULATED_STARTS.ts";

export const SIMULATION_OPTIONS_SCHEMA = v.object({
  seed: v.number(),
  players: v.picklist(PLAYER_COUNTS),
  start: v.picklist([...SIMULATED_STARTS, "settled"]),
  maxSteps: v.number(),
  maxRounds: v.number(),
  acceptedActions: v.number(),
  hostileShare: v.number(),
  reorderShare: v.number(),
  undoShare: v.number(),
  leavingShare: v.number(),
  leavingWhileClosedShare: v.number(),
  closeVoteShare: v.number(),
  longestThinkMs: v.number(),
  shouldCheckInvariants: v.boolean(),
});
