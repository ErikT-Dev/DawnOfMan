import * as v from "valibot";
import { ACTION_ID_SCHEMA } from "./ACTION_ID_SCHEMA";
import { REASON_CODES } from "./REASON_CODES";

export const REJECTED_MESSAGE_SCHEMA = v.object({
  type: v.literal("rejected"),
  protocolVersion: v.number(),
  actionId: v.nullable(ACTION_ID_SCHEMA),
  reason: v.picklist(REASON_CODES),
});
