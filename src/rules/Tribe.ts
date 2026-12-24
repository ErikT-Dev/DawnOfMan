import type { TribeView } from "../shared/TribeView";
import type { TribeDeparture } from "./TribeDeparture";
import type { TurnMove } from "./TurnMove";
import type { Unit } from "./Unit";

export type Tribe = Omit<
  TribeView,
  "units" | "endPoints" | "upkeepLevel" | "upkeepCost" | "holdingPlaces" | "abilities" | "tradeResources" | "masterTargets" | "isAway" | "hasLeft"
> & {
  readonly units: ReadonlyArray<Unit>;
  readonly boxTenUses: number;
  readonly turnMoves: ReadonlyArray<TurnMove>;
  readonly turnHunts: number;
  readonly freeMovesUsed: number;
  readonly timeBankMs: number;
  readonly departure: TribeDeparture | null;
};
