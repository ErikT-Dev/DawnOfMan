import * as v from "valibot";
import { CLOCK_KINDS } from "./CLOCK_KINDS";
import type { ClockView } from "./ClockView";
import { SEATS } from "./SEATS";

export const CLOCK_VIEW_SCHEMA: v.GenericSchema<unknown, ClockView> = v.object({
  kind: v.picklist(CLOCK_KINDS),
  seat: v.picklist(SEATS),
  deadline: v.number(),
  freeTimeEndsAt: v.number(),
});
