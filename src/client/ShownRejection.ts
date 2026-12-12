import type { GameIntent } from "../shared/GameIntent";
import type { ReasonCode } from "../shared/ReasonCode";

export type ShownRejection = {
  readonly reason: ReasonCode;
  readonly intent: GameIntent | null;
};
