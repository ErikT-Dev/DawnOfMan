import type { Resource } from "./Resource";
import type { Seat } from "./Seat";
import type { TradeGain } from "./TradeGain";

export type TradeIntent = {
  readonly type: "trade";
  readonly with: Seat;
  readonly gain: TradeGain;
  readonly resources?: ReadonlyArray<Resource>;
  readonly makeRoom?: Resource;
};
