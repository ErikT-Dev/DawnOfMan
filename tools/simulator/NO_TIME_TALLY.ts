import type { TimeTally } from "./TimeTally.ts";

export const NO_TIME_TALLY: TimeTally = {
  turns: 1,
  turnTimeOuts: 0,
  choiceTimeOuts: 0,
  alarmWrites: 0,
  alarmRuns: 0,
  awakeMs: 0,
};
