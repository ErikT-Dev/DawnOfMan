import type { ReasonCode } from "../shared/ReasonCode";
import type { ActingUnit } from "./ActingUnit";

export function findForagerRejection({ tribe, unit }: ActingUnit): ReasonCode | undefined {
  if (unit.kind === "Warrior") {
    return "no_such_unit";
  }
  return tribe.settlements.some(({ level, at }) => level === "city" && at === unit.at)
    ? "cannot_forage"
    : undefined;
}
