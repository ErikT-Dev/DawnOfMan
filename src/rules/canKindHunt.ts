import type { UnitKind } from "../shared/UnitKind";
import type { Tribe } from "./Tribe";

const AGE_ENDING_HUMAN_HUNTING = 2;

export function canKindHunt({ age }: Pick<Tribe, "age">, kind: UnitKind): boolean {
  return kind !== "Human" || age < AGE_ENDING_HUMAN_HUNTING;
}
