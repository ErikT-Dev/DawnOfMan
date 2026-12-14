import * as v from "valibot";
import { EXPERIENCE_BOXES } from "./EXPERIENCE_BOXES";
import { RESOURCES } from "./RESOURCES";

export const SPEND_EXPERIENCE_INTENT_ENTRIES = {
  type: v.literal("spend_experience"),
  box: v.picklist(EXPERIENCE_BOXES),
  makeRoom: v.exactOptional(v.picklist(RESOURCES)),
};
