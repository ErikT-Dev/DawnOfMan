import * as v from "valibot";
import { PIECE_ID_SCHEMA } from "./PIECE_ID_SCHEMA";

export const CHANGE_ORDER_INTENT_ENTRIES = {
  type: v.literal("change_order"),
  order: v.array(PIECE_ID_SCHEMA),
};
