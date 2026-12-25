import { ACTIONS_PER_DAY } from "./ACTIONS_PER_DAY";
import { wholeSettingOf } from "./wholeSettingOf";

export function actionsPerDayOf(env: object): number {
  return wholeSettingOf(env, "ACTIONS_PER_DAY", ACTIONS_PER_DAY);
}
