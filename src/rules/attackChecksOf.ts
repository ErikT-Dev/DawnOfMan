import type { ActionCheck } from "../shared/ActionCheck";
import type { ConquestChoice } from "../shared/ConquestChoice";
import type { RefusalReason } from "../shared/RefusalReason";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { attackCostOf } from "./attackCostOf";
import { checkOfAttempts } from "./checkOfAttempts";
import { findActingRejection } from "./findActingRejection";
import { findOtherSettlementOwner } from "./findOtherSettlementOwner";
import { firstRefusalOf } from "./firstRefusalOf";
import { hexNeighbours } from "./hexNeighbours";
import { MOVES_PER_TURN } from "./MOVES_PER_TURN";
import { prepareAttack } from "./prepareAttack";
import type { UnitInMatch } from "./UnitInMatch";

const ENEMY_OUT_OF_REACH: ReadonlyArray<RefusalReason> = ["strength_too_low", "cannot_enter"];

function attackCheckOf(
  acting: UnitInMatch,
  conquest: { readonly settlement?: ConquestChoice },
  reasonsNamed: ReadonlyArray<RefusalReason>,
): ActionCheck {
  const { state, tribe, unit } = acting;
  return (
    firstRefusalOf([
      findActingRejection(acting),
      unit.movesUsed >= MOVES_PER_TURN[unit.kind] ? "no_move_left" : undefined,
    ]) ??
    checkOfAttempts(
      tribe,
      hexNeighbours(unit.at).map((to) => ({
        result: prepareAttack(state, {
          type: "attack",
          by: tribe.seat,
          from: unit.at,
          to,
          ...conquest,
        }),
        price: attackCostOf(conquest),
      })),
      reasonsNamed,
    )
  );
}

export function attackChecksOf(
  acting: UnitInMatch,
  turnRefusal: ActionCheck | undefined,
): ReadonlyArray<UnitActionCheck> {
  const { state, tribe, unit } = acting;
  if (unit.kind === "Human") {
    return [];
  }
  const settledNeighbours = hexNeighbours(unit.at).filter(
    (at) => findOtherSettlementOwner(state, tribe.seat, at) !== undefined,
  );
  const isEnemyInSettlement = state.tribes.some(
    ({ seat, units }) =>
      seat !== tribe.seat && units.some(({ at }) => settledNeighbours.includes(at)),
  );
  const reasonsOfUnits: ReadonlyArray<RefusalReason> = isEnemyInSettlement
    ? [...ENEMY_OUT_OF_REACH, "invalid_choice"]
    : ENEMY_OUT_OF_REACH;
  return [
    { action: "attack", check: turnRefusal ?? attackCheckOf(acting, {}, reasonsOfUnits) },
    ...(settledNeighbours.length > 0
      ? [
          {
            action: "attack_settlement",
            check:
              turnRefusal ?? attackCheckOf(acting, { settlement: "take" }, ENEMY_OUT_OF_REACH),
          } as const,
        ]
      : []),
  ];
}
