import { UNIT_KINDS } from "../shared/UNIT_KINDS";
import type { UnitKind } from "../shared/UnitKind";
import { UNIT_LIMITS } from "./UNIT_LIMITS";

function countOf(kinds: ReadonlyArray<UnitKind>, kind: UnitKind): number {
  return kinds.filter((candidate) => candidate === kind).length;
}

export function unitLimitExcesses(kinds: ReadonlyArray<UnitKind>): ReadonlyArray<number> {
  const humans = countOf(kinds, "Human");
  const warriors = countOf(kinds, "Warrior");
  const leaders = countOf(kinds, "Leader");
  return [
    ...UNIT_KINDS.map((kind) => Math.max(0, countOf(kinds, kind) - UNIT_LIMITS[kind])),
    Math.max(0, warriors - humans),
    Math.max(0, leaders - warriors),
  ];
}
