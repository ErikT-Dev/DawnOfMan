import * as v from "valibot";
import { RESOURCES } from "./RESOURCES";

export const MAKE_ROOM_INTENT_ENTRIES = {
  type: v.literal("make_room"),
  makeRoom: v.exactOptional(v.picklist(RESOURCES)),
};
