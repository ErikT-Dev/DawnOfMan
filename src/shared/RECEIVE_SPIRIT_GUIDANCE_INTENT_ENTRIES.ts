import * as v from "valibot";
import { SPIRIT_GUIDANCES } from "./SPIRIT_GUIDANCES";

export const RECEIVE_SPIRIT_GUIDANCE_INTENT_ENTRIES = {
  type: v.literal("receive_spirit_guidance"),
  number: v.picklist(SPIRIT_GUIDANCES),
};
