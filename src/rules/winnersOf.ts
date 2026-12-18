import type { Seat } from "../shared/Seat";
import { endPointsOf } from "./endPointsOf";
import type { Tribe } from "./Tribe";

export function winnersOf(tribes: ReadonlyArray<Tribe>): ReadonlyArray<Seat> {
  const totals = tribes.map((tribe) => ({
    seat: tribe.seat,
    total: tribe.victoryPoints + endPointsOf(tribe),
  }));
  const highest = Math.max(...totals.map(({ total }) => total));
  return totals.filter(({ total }) => total === highest).map(({ seat }) => seat);
}
