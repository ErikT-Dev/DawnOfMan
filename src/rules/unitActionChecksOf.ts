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

function humanChecksOf(acting: UnitInMatch): ReadonlyArray<UnitActionCheck> {
  return acting.unit.kind === "Human"
    ? [
        { action: "create", check: createCheckOf(acting) },
        ...settlementChecksOf(acting),
        { action: "domesticate", check: domesticateCheckOf(acting) },
      ]
    : [];
}

export function unitActionChecksOf(acting: UnitInMatch): ReadonlyArray<UnitActionCheck> {
  const checks = [
    ...movingChecksOf(acting),
    ...foodChecksOf(acting),
    ...attackChecksOf(acting),
    ...trainChecksOf(acting),
    ...humanChecksOf(acting),
  ];
  const turnRefusal = firstRefusalOf([findTurnRejection(acting.state, acting.tribe.seat)]);
  return turnRefusal === undefined
    ? checks
    : checks.map((check) => ({ ...check, check: turnRefusal }));
}
