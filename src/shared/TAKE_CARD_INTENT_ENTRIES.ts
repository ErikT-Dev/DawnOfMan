import * as v from "valibot";
import { CARD_NUMBER_SCHEMA } from "./CARD_NUMBER_SCHEMA";
import { RESOURCES } from "./RESOURCES";

export const TAKE_CARD_INTENT_ENTRIES = {
  type: v.literal("take_card"),
  card: CARD_NUMBER_SCHEMA,
  makeRoom: v.exactOptional(v.picklist(RESOURCES)),
};
