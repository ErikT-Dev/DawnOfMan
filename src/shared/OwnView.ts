import type { ActionChecks } from "./ActionChecks";
import type { EventHints } from "./EventHints";
import type { FoodPrice } from "./FoodPrice";
import type { Learnings } from "./Learnings";
import type { OwnHexView } from "./OwnHexView";
import type { OwnPiece } from "./OwnPiece";
import type { PayableBoardActions } from "./PayableBoardActions";
import type { ScoutingView } from "./ScoutingView";
import type { StealPrice } from "./StealPrice";
import type { TileBonus } from "./TileBonus";
import type { TileChoices } from "./TileChoices";

export type OwnView = {
  readonly hexes: ReadonlyArray<OwnHexView>;
  readonly pieces: ReadonlyArray<OwnPiece>;
  readonly learnings: Learnings;
  readonly stealPrices: ReadonlyArray<StealPrice>;
  readonly foodPrices: ReadonlyArray<FoodPrice>;
  readonly boardActions: PayableBoardActions;
  readonly tileBonuses: ReadonlyArray<TileBonus>;
  readonly tileChoices: TileChoices;
  readonly actionChecks: ActionChecks;
  readonly eventHints: EventHints;
  readonly hexesPerScouting: number;
  readonly scouting: ScoutingView | null;
};
