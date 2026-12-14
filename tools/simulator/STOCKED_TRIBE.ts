import { LOCKED_PARTS } from "../../src/shared/LOCKED_PARTS.ts";
import type { UnitKind } from "../../src/shared/UnitKind.ts";

export const STOCKED_TRIBE = {
  unitKinds: ["Warrior", "Human"] satisfies ReadonlyArray<UnitKind>,
  unlocked: LOCKED_PARTS,
  strength: 1,
  upgrades: { Strength: 1, Action: 1 },
  resources: { Opportunity: 2, Skill: 2, Morale: 2 },
} as const;
