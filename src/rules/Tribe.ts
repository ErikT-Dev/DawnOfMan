import type { TribeView } from "../shared/TribeView";
import type { TribeDeparture } from "./TribeDeparture";
import type { TribeSettlement } from "./TribeSettlement";
import type { TurnMove } from "./TurnMove";
import type { Unit } from "./Unit";

export type Tribe = Omit<
  TribeView,
  "units" | "settlements" | "endPoints" | "upkeepLevel" | "upkeepCost" | "upkeep" | "endOfTurnLoss" | "holdingPlaces" | "abilities" | "tradeResources" | "masterTargets" | "isAway" | "hasLeft"
> & {
  readonly units: ReadonlyArray<Unit>;
  readonly settlements: ReadonlyArray<TribeSettlement>;
  readonly pieceOrder: ReadonlyArray<number>;
  readonly nextPieceId: number;
  readonly boxTenUses: number;
  readonly turnMoves: ReadonlyArray<TurnMove>;
  readonly turnHunts: number;
  readonly freeMovesUsed: number;
  readonly timeBankMs: number;
  readonly departure: TribeDeparture | null;
};
