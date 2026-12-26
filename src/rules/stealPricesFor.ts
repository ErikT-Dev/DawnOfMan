import type { Seat } from "../shared/Seat";
import type { StealPrice } from "../shared/StealPrice";
import { stealableCardsOf } from "./stealableCardsOf";
import { stealPriceOf } from "./stealPriceOf";
import type { Tribe } from "./Tribe";

export function stealPricesFor(
  seat: Seat,
  tribes: ReadonlyArray<Tribe>,
): ReadonlyArray<StealPrice> {
  return tribes
    .filter((tribe) => tribe.seat !== seat)
    .flatMap((tribe) =>
      stealableCardsOf(tribe).map(({ card }) => ({ card, influence: stealPriceOf(tribe) })),
    );
}
