import * as v from "valibot";
import { HEX_KEY_SCHEMA } from "./HEX_KEY_SCHEMA";

const EXTRA_SCHEMA = v.pipe(v.number(), v.integer(), v.minValue(0));

export const EVENT_HINTS_SCHEMA = v.object({
  freeMoves: v.array(v.object({ from: HEX_KEY_SCHEMA, to: HEX_KEY_SCHEMA })),
  plentyExtras: v.array(v.object({ at: HEX_KEY_SCHEMA, forage: EXTRA_SCHEMA, hunt: EXTRA_SCHEMA })),
  onInhospitable: v.array(HEX_KEY_SCHEMA),
});
