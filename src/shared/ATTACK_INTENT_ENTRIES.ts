import * as v from "valibot";
import { CONQUEST_CHOICES } from "./CONQUEST_CHOICES";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { RESOURCES } from "./RESOURCES";

export const ATTACK_INTENT_ENTRIES = {
  type: v.literal("attack"),
  from: HEX_KEY_SCHEMA,
  to: HEX_KEY_SCHEMA,
  makeRoom: v.exactOptional(v.picklist(RESOURCES)),
  settlement: v.exactOptional(v.picklist(CONQUEST_CHOICES)),
  choice: v.exactOptional(v.string()),
};
