import type { LockedPart } from "../shared/LockedPart";
import type { Tribe } from "./Tribe";

export function isUnlocked(tribe: Pick<Tribe, "unlocked">, part: LockedPart): boolean {
  return tribe.unlocked.includes(part);
}
