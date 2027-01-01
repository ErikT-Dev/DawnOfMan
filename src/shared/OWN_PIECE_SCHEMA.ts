import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";
import { PIECE_ID_SCHEMA } from "./PIECE_ID_SCHEMA";
import { SETTLEMENT_LEVELS } from "./SETTLEMENT_LEVELS";
import { UNIT_KINDS } from "./UNIT_KINDS";

export const OWN_PIECE_SCHEMA = v.variant("kind", [
  v.object({
    kind: v.literal("unit"),
    id: PIECE_ID_SCHEMA,
    unitKind: v.picklist(UNIT_KINDS),
    at: HEX_KEY_SCHEMA,
  }),
  v.object({
    kind: v.literal("settlement"),
    id: PIECE_ID_SCHEMA,
    level: v.picklist(SETTLEMENT_LEVELS),
    at: HEX_KEY_SCHEMA,
  }),
]);
