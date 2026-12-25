import type { Seat } from "../shared/Seat";
import type { SettlementLevel } from "../shared/SettlementLevel";
import type { EndPoints } from "./EndPoints";

export type TribeResult = {
  readonly seat: Seat;
  readonly result: "won" | "lost" | "left";
  readonly leftInRound: number | null;
  readonly place: number;
  readonly victoryPoints: number;
  readonly endPoints: EndPoints;
  readonly age: number;
  readonly settlements: Readonly<Record<SettlementLevel, number>>;
  readonly completeCards: number;
};
