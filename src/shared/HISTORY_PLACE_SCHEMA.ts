import * as v from "valibot";
import type { HistoryPlace } from "./HistoryPlace";

export const HISTORY_PLACE_SCHEMA: v.GenericSchema<unknown, HistoryPlace> = v.object({
  endedAt: v.pipe(v.number(), v.safeInteger()),
  recordId: v.string(),
});
