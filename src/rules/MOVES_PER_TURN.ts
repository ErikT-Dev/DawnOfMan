import type { UnitKind } from "../shared/UnitKind";

export const MOVES_PER_TURN: Readonly<Record<UnitKind, number>> = {
  Human: 1,
  Warrior: 1,
  Leader: 2,
};
