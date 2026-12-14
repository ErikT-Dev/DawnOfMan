import type { ClearMarksIntent } from "./ClearMarksIntent";
import type { CreateIntent } from "./CreateIntent";
import type { EndTurnIntent } from "./EndTurnIntent";
import type { ForageIntent } from "./ForageIntent";
import type { InfluenceToCraftIntent } from "./InfluenceToCraftIntent";
import type { LoseUnitIntent } from "./LoseUnitIntent";
import type { MakeRoomIntent } from "./MakeRoomIntent";
import type { MoveIntent } from "./MoveIntent";
import type { ScoutIntent } from "./ScoutIntent";
import type { SpendExperienceIntent } from "./SpendExperienceIntent";
import type { TrainIntent } from "./TrainIntent";

export type GameIntent =
  | MoveIntent
  | ScoutIntent
  | CreateIntent
  | TrainIntent
  | ForageIntent
  | InfluenceToCraftIntent
  | SpendExperienceIntent
  | ClearMarksIntent
  | MakeRoomIntent
  | LoseUnitIntent
  | EndTurnIntent;
