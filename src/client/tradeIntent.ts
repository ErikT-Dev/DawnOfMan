import type { Resource } from "../shared/Resource";
import type { Seat } from "../shared/Seat";
import type { TradeGain } from "../shared/TradeGain";
import type { TradeIntent } from "../shared/TradeIntent";

export function tradeIntent(
  partner: Seat,
  gain: TradeGain,
  resources: ReadonlyArray<Resource>,
  makeRoom: Resource | null,
): TradeIntent {
  return {
    type: "trade",
    with: partner,
    gain,
    ...(resources.length === 0 ? {} : { resources }),
    ...(makeRoom === null ? {} : { makeRoom }),
  };
}
