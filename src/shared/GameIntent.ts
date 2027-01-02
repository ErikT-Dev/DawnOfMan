import type { AttackIntent } from "./AttackIntent";
import type { BuildIntent } from "./BuildIntent";
import type { ChooseLaterIntent } from "./ChooseLaterIntent";
import type { ChangeOrderIntent } from "./ChangeOrderIntent";
import type { ClearMarksIntent } from "./ClearMarksIntent";
import type { CreateIntent } from "./CreateIntent";
import type { AdoptTraditionIntent } from "./AdoptTraditionIntent";
import type { ReceiveSpiritGuidanceIntent } from "./ReceiveSpiritGuidanceIntent";
import type { DomesticateIntent } from "./DomesticateIntent";
import type { DiscoverIntent } from "./DiscoverIntent";
import type { EndTurnIntent } from "./EndTurnIntent";
import type { EscapeIntent } from "./EscapeIntent";
import type { ExhaustIntent } from "./ExhaustIntent";
import type { ForageIntent } from "./ForageIntent";
import type { HuntIntent } from "./HuntIntent";
import type { InfluenceToCraftIntent } from "./InfluenceToCraftIntent";
import type { LoseUnitIntent } from "./LoseUnitIntent";
import type { MakeRoomIntent } from "./MakeRoomIntent";
import type { MasterIntent } from "./MasterIntent";
import type { PayIntent } from "./PayIntent";
import type { RebuildIntent } from "./RebuildIntent";
import type { RecoverIntent } from "./RecoverIntent";
import type { MoveIntent } from "./MoveIntent";
import type { FinishScoutingIntent } from "./FinishScoutingIntent";
import type { StartScoutingIntent } from "./StartScoutingIntent";
import type { UncoverIntent } from "./UncoverIntent";
import type { SpendExperienceIntent } from "./SpendExperienceIntent";
import type { StealCardIntent } from "./StealCardIntent";
import type { TakeCardIntent } from "./TakeCardIntent";
import type { TradeIntent } from "./TradeIntent";
import type { TrainIntent } from "./TrainIntent";
import type { UndoIntent } from "./UndoIntent";
import type { UpgradeIntent } from "./UpgradeIntent";
import type { UseAbilityIntent } from "./UseAbilityIntent";

export type GameIntent =
  | MoveIntent
  | StartScoutingIntent
  | UncoverIntent
  | FinishScoutingIntent
  | CreateIntent
  | TrainIntent
  | ForageIntent
  | ExhaustIntent
  | RecoverIntent
  | HuntIntent
  | AttackIntent
  | TradeIntent
  | BuildIntent
  | UpgradeIntent
  | RebuildIntent
  | DomesticateIntent
  | AdoptTraditionIntent
  | ReceiveSpiritGuidanceIntent
  | TakeCardIntent
  | StealCardIntent
  | DiscoverIntent
  | MasterIntent
  | UseAbilityIntent
  | PayIntent
  | ChooseLaterIntent
  | InfluenceToCraftIntent
  | SpendExperienceIntent
  | ClearMarksIntent
  | MakeRoomIntent
  | LoseUnitIntent
  | EscapeIntent
  | ChangeOrderIntent
  | UndoIntent
  | EndTurnIntent;
