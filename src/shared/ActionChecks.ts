import type { AbilityCheck } from "./AbilityCheck";
import type { ActionCheck } from "./ActionCheck";
import type { CardCheck } from "./CardCheck";
import type { ExperienceBoxCheck } from "./ExperienceBoxCheck";
import type { SpiritGuidanceCheck } from "./SpiritGuidanceCheck";
import type { TradeCheck } from "./TradeCheck";
import type { TraditionCheck } from "./TraditionCheck";
import type { UnitChecks } from "./UnitChecks";

export type ActionChecks = {
  readonly units: ReadonlyArray<UnitChecks>;
  readonly exhaust: ActionCheck;
  readonly recover: ActionCheck;
  readonly endTurn: ActionCheck;
  readonly undo: ActionCheck;
  readonly takeCards: ReadonlyArray<CardCheck>;
  readonly stealCards: ReadonlyArray<CardCheck>;
  readonly discover: ActionCheck;
  readonly master: ActionCheck;
  readonly traditions: ReadonlyArray<TraditionCheck>;
  readonly spiritGuidances: ReadonlyArray<SpiritGuidanceCheck>;
  readonly influenceToCraft: ActionCheck;
  readonly experienceBoxes: ReadonlyArray<ExperienceBoxCheck>;
  readonly clearMarks: ActionCheck;
  readonly trades: ReadonlyArray<TradeCheck>;
  readonly abilities: ReadonlyArray<AbilityCheck>;
};
