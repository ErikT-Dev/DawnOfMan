import type { HexKey } from "../../src/shared/HexKey";
import type { Seat } from "../../src/shared/Seat";
import type { UnitKind } from "../../src/shared/UnitKind";
import type { MapExhibit } from "./MapExhibit";

function unitExhibit(at: HexKey, kind: UnitKind, seat: Seat, isTapped: boolean): MapExhibit {
  return {
    at,
    name: isTapped ? `${kind}, tapped` : kind,
    land: "Meadows",
    extra: null,
    seat,
    pieces: { units: [{ kind, at, movesUsed: 0, isTapped, isNew: false }] },
  };
}

export const UNIT_EXHIBITS: ReadonlyArray<MapExhibit> = [
  unitExhibit("-2,-1", "Human", 2, false),
  unitExhibit("0,-1", "Warrior", 1, false),
  unitExhibit("2,-1", "Leader", 3, false),
  unitExhibit("-3,1", "Human", 2, true),
  unitExhibit("-1,1", "Warrior", 1, true),
  unitExhibit("1,1", "Leader", 3, true),
];
