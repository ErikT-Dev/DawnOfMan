import type { ActionCheck } from "./ActionCheck";
import type { Seat } from "./Seat";

export type TradeCheck = {
  readonly with: Seat;
  readonly checksByResourcesTaken: ReadonlyArray<ActionCheck>;
};
