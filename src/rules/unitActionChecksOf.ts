import type { ActionCheck } from "../shared/ActionCheck";
import type { UnitActionCheck } from "../shared/UnitActionCheck";
import { attackChecksOf } from "./attackChecksOf";
import { createCheckOf } from "./createCheckOf";
import { domesticateCheckOf } from "./domesticateCheckOf";
import { findTurnRejection } from "./findTurnRejection";
import { firstRefusalOf } from "./firstRefusalOf";
import { foodChecksOf } from "./foodChecksOf";
import { movingChecksOf } from "./movingChecksOf";
import { settlementChecksOf } from "./settlementChecksOf";
import { trainChecksOf } from "./trainChecksOf";
import type { UnitInMatch } from "./UnitInMatch";

function humanChecksOf(
  acting: UnitInMatch,
  turnRefusal: ActionCheck | undefined,
): ReadonlyArray<UnitActionCheck> {
  return acting.unit.kind === "Human"
    ? [
        { action: "create", check: turnRefusal ?? createCheckOf(acting) },
        ...settlementChecksOf(acting, turnRefusal),
        { action: "domesticate", check: turnRefusal ?? domesticateCheckOf(acting) },
      ]
    : [];
}

export function unitActionChecksOf(acting: UnitInMatch): ReadonlyArray<UnitActionCheck> {
  const turnRefusal = firstRefusalOf([findTurnRejection(acting.state, acting.tribe.seat)]);
  return [
    ...movingChecksOf(acting, turnRefusal),
    ...foodChecksOf(acting, turnRefusal),
    ...attackChecksOf(acting, turnRefusal),
    ...trainChecksOf(acting, turnRefusal),
    ...humanChecksOf(acting, turnRefusal),
  ];
}
