import type { UnitKind } from "../shared/UnitKind";

export const UNIT_LIMITS: Readonly<Record<UnitKind, number>> = {
  Human: 3,
  Warrior: 2,
  Leader: 1,
};
