import type { ActionCheck } from "../shared/ActionCheck";
import { breaksUnitLimits } from "./breaksUnitLimits";
import { checkOfAttempts } from "./checkOfAttempts";
import { createCostOf } from "./createCostOf";
import { createHuman } from "./createHuman";
import { distinctValues } from "./distinctValues";
import { findOwnUnit } from "./findOwnUnit";
import { firstRefusalOf } from "./firstRefusalOf";
import { hexNeighbours } from "./hexNeighbours";
import { ownNeighboursOf } from "./ownNeighboursOf";
import type { UnitInMatch } from "./UnitInMatch";

export function createCheckOf({ state, tribe, unit }: UnitInMatch): ActionCheck {
  const parent = findOwnUnit(state, tribe.seat, unit.at);
  const kinds = tribe.units.map(({ kind }) => kind);
  const price = createCostOf(tribe);
  return (
    firstRefusalOf([
      parent.ok ? undefined : parent.error,
      breaksUnitLimits(kinds, [...kinds, "Human"]) ? "unit_limit" : undefined,
    ]) ??
    checkOfAttempts(
      tribe,
      ownNeighboursOf(tribe, unit.at).flatMap((partner) =>
        distinctValues([...hexNeighbours(unit.at), ...hexNeighbours(partner)]).map((at) => ({
          result: createHuman(state, {
            type: "create",
            by: tribe.seat,
            parents: [unit.at, partner],
            at,
          }),
          price,
        })),
      ),
    )
  );
}
