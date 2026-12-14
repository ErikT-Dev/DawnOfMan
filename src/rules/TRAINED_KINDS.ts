import type { UnitKind } from "../shared/UnitKind";

export const TRAINED_KINDS: Readonly<Record<UnitKind, "Warrior" | "Leader" | null>> = {
  Human: "Warrior",
  Warrior: "Leader",
  Leader: null,
};
