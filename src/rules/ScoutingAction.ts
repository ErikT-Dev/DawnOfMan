import type { FinishScoutingIntent } from "../shared/FinishScoutingIntent";
import type { Seat } from "../shared/Seat";
import type { StartScoutingIntent } from "../shared/StartScoutingIntent";
import type { UncoverIntent } from "../shared/UncoverIntent";

export type ScoutingAction = (StartScoutingIntent | UncoverIntent | FinishScoutingIntent) & {
  readonly by: Seat;
};
