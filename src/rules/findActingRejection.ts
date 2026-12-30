import type { ReasonCode } from "../shared/ReasonCode";
import { findActingUnit } from "./findActingUnit";
import type { UnitInMatch } from "./UnitInMatch";

export function findActingRejection({
  state,
  tribe,
  unit,
}: Pick<UnitInMatch, "state" | "tribe" | "unit">): ReasonCode | undefined {
  const acting = findActingUnit(state, tribe.seat, unit.at);
  return acting.ok ? undefined : acting.error;
}
