import type { Seat } from "../shared/Seat";
import type { TradeIntent } from "../shared/TradeIntent";

export type TradeAction = TradeIntent & {
  readonly by: Seat;
};
