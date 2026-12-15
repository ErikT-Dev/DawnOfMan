import type { Seat } from "../shared/Seat";
import type { AttackAction } from "./AttackAction";

export type AttackAwaitingEscape = {
  readonly attack: AttackAction;
  readonly attackedSeat: Seat;
  readonly isUnitLossDue: boolean;
  readonly isAttackerUnitLossDue: boolean;
};
