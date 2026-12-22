import type { TribeView } from "../shared/TribeView";
import type { TurnMove } from "./TurnMove";
import type { Unit } from "./Unit";

export type Tribe = Omit<
  TribeView,
  "units" | "endPoints" | "upkeepLevel" | "upkeepCost" | "holdingPlaces" | "abilities" | "tradeResources" | "masterTargets" | "isAway"
> & {
  readonly units: ReadonlyArray<Unit>;
  readonly boxTenUses: number;
  readonly turnMoves: ReadonlyArray<TurnMove>;
  readonly turnHunts: number;
  readonly freeMovesUsed: number;
  readonly timeBankMs: number;
};
