import { LOCKED_PARTS } from "../../src/shared/LOCKED_PARTS.ts";
import type { UnitKind } from "../../src/shared/UnitKind.ts";

export const STOCKED_TRIBE = {
  unitKinds: ["Warrior", "Human"] satisfies ReadonlyArray<UnitKind>,
  unlocked: LOCKED_PARTS,
  strength: 1,
  upgrades: { Strength: 1, Action: 1 },
  resources: { Opportunity: 2, Skill: 2, Morale: 2, Production: 2, Idea: 1 },
  resourceLimit: 9,
  ageOneCards: [17, 18, 19, 26],
  techsDiscovered: 2,
} as const;
