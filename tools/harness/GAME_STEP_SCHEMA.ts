import * as v from "valibot";
import { EXPERIENCE_BOXES } from "../../src/shared/EXPERIENCE_BOXES.ts";
import { RESOURCES } from "../../src/shared/RESOURCES.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { TRADE_GAINS } from "../../src/shared/TRADE_GAINS.ts";
import { GAME_STEP_ACTIONS } from "./GAME_STEP_ACTIONS.ts";

export const GAME_STEP_SCHEMA = v.object({
  action: v.picklist(GAME_STEP_ACTIONS),
  by: v.optional(v.picklist(SEATS)),
  from: v.optional(v.string()),
  to: v.optional(v.string()),
  unit: v.optional(v.string()),
  reveal: v.optional(v.array(v.string())),
  move_to: v.optional(v.string()),
  parents: v.optional(v.array(v.string())),
  box: v.optional(v.picklist(EXPERIENCE_BOXES)),
  make_room: v.optional(v.picklist(RESOURCES)),
  at: v.optional(v.string()),
  helper: v.optional(v.string()),
  level: v.optional(v.string()),
  kind: v.optional(v.string()),
  tradition: v.optional(v.string()),
  number: v.optional(v.number()),
  settlement: v.optional(v.string()),
  path: v.optional(v.array(v.string())),
  order: v.optional(v.array(v.string())),
  with: v.optional(v.picklist(SEATS)),
  gain: v.optional(v.picklist(TRADE_GAINS)),
  resources: v.optional(v.array(v.picklist(RESOURCES))),
  card: v.optional(v.number()),
  discoveries: v.optional(v.array(v.string())),
  discovery: v.optional(v.string()),
  age: v.optional(v.number()),
  choice: v.optional(v.string()),
  choices: v.optional(v.record(v.string(), v.string())),
  protocol_version: v.optional(v.picklist(["current", "old", "unknown"]), "current"),
  token: v.optional(v.picklist(["own", "forged", "other"]), "own"),
  action_id: v.optional(v.string()),
  state_version: v.optional(v.picklist(["current", "old"]), "current"),
  raw: v.optional(v.string()),
});
