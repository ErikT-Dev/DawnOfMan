export type TimeTally = {
  readonly turns: number;
  readonly turnTimeOuts: number;
  readonly choiceTimeOuts: number;
  readonly alarmWrites: number;
  readonly alarmRuns: number;
  readonly awakeMs: number;
};
