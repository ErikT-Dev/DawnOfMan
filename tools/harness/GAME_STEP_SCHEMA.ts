import * as v from "valibot";
import { SEATS } from "../../src/shared/SEATS.ts";

export const GAME_STEP_SCHEMA = v.object({
  action: v.picklist(["move", "end_turn", "resync"]),
  by: v.optional(v.picklist(SEATS)),
  from: v.optional(v.string()),
  to: v.optional(v.string()),
  protocol_version: v.optional(v.picklist(["current", "old", "unknown"]), "current"),
  token: v.optional(v.picklist(["own", "forged", "other"]), "own"),
  action_id: v.optional(v.string()),
  state_version: v.optional(v.picklist(["current", "old"]), "current"),
  raw: v.optional(v.string()),
});
