import type { ClearMarksIntent } from "./ClearMarksIntent";
import type { EndTurnIntent } from "./EndTurnIntent";
import type { InfluenceToCraftIntent } from "./InfluenceToCraftIntent";
import type { LoseUnitIntent } from "./LoseUnitIntent";
import type { MakeRoomIntent } from "./MakeRoomIntent";
import type { MoveIntent } from "./MoveIntent";
import type { ScoutIntent } from "./ScoutIntent";
import type { SpendExperienceIntent } from "./SpendExperienceIntent";

export type GameIntent =
  | MoveIntent
  | ScoutIntent
  | InfluenceToCraftIntent
  | SpendExperienceIntent
  | ClearMarksIntent
  | MakeRoomIntent
  | LoseUnitIntent
  | EndTurnIntent;
