import type { UnitKind } from "../../../shared/UnitKind";
import type { PaintedPlace } from "./PaintedPlace";
import { PAINTED_PLACES } from "./PAINTED_PLACES";

export function unitPlaceOf(kind: UnitKind, isAlone: boolean): PaintedPlace {
  if (kind === "Human") {
    return isAlone ? PAINTED_PLACES.humanAlone : PAINTED_PLACES.humanBesideAnotherPiece;
  }
  return isAlone ? PAINTED_PLACES.groupAlone : PAINTED_PLACES.groupBesideAnotherPiece;
}
