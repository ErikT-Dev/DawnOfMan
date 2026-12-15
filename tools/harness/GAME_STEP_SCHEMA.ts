import * as v from "valibot";
import { EXPERIENCE_BOXES } from "../../src/shared/EXPERIENCE_BOXES.ts";
import { RESOURCES } from "../../src/shared/RESOURCES.ts";
import { SEATS } from "../../src/shared/SEATS.ts";
import { TRADE_GAINS } from "../../src/shared/TRADE_GAINS.ts";

export const GAME_STEP_SCHEMA = v.object({
  action: v.picklist([
    "move",
    "scout",
    "create",
    "train",
    "forage",
    "exhaust",
    "recover",
    "hunt",
    "attack",
    "trade",
    "take_card",
    "steal_card",
    "influence_to_craft",
    "spend_experience",
    "clear_marks",
    "make_room",
    "lose_unit",
    "escape",
    "end_turn",
    "resync",
  ]),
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
  path: v.optional(v.array(v.string())),
  with: v.optional(v.picklist(SEATS)),
  gain: v.optional(v.picklist(TRADE_GAINS)),
  card: v.optional(v.number()),
  protocol_version: v.optional(v.picklist(["current", "old", "unknown"]), "current"),
  token: v.optional(v.picklist(["own", "forged", "other"]), "own"),
  action_id: v.optional(v.string()),
  state_version: v.optional(v.picklist(["current", "old"]), "current"),
  raw: v.optional(v.string()),
});
