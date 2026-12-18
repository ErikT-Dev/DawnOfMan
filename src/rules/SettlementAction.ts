import type { SettlementIntentType } from "../shared/SettlementIntentType";
import type { GameAction } from "./GameAction";

export type SettlementAction = Extract<
  GameAction,
  { readonly type: Exclude<SettlementIntentType, "domesticate"> }
>;
