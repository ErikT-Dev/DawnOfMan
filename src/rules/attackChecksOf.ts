import type { ActionCheck } from "../shared/ActionCheck";
import type { ConquestChoice } from "../shared/ConquestChoice";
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

function attackCheckOf(
  acting: UnitInMatch,
  conquest: { readonly settlement?: ConquestChoice },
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
  const isBesideSettlement = hexNeighbours(unit.at).some(
    (at) => findOtherSettlementOwner(state, tribe.seat, at) !== undefined,
  );
  return [
    { action: "attack", check: turnRefusal ?? attackCheckOf(acting, {}) },
    ...(isBesideSettlement
      ? [
          {
            action: "attack_settlement",
            check: turnRefusal ?? attackCheckOf(acting, { settlement: "take" }),
          } as const,
        ]
      : []),
  ];
}
