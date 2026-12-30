import type { HexKey } from "../../src/shared/HexKey";
import type { SettlementLevel } from "../../src/shared/SettlementLevel";
import type { MapExhibit } from "./MapExhibit";

function settlementExhibit(at: HexKey, name: string, level: SettlementLevel): MapExhibit {
  const pieces = { settlements: [{ level, at }] };
  return { at, name, land: "Meadows", extra: null, seat: 2, pieces };
}

export const SETTLEMENT_EXHIBITS: ReadonlyArray<MapExhibit> = [
  settlementExhibit("-2,-1", "Settlement", "settlement"),
  settlementExhibit("0,-1", "Village", "village"),
  settlementExhibit("2,-1", "City", "city"),
  {
    at: "-2,1",
    name: "Domesticated animals",
    land: "Meadows",
    extra: "Herds",
    seat: 2,
    pieces: { domesticated: [{ kind: "animals", at: "-2,1" }] },
  },
  {
    at: "0,1",
    name: "Domesticated grains",
    land: "Meadows",
    extra: "Grains",
    seat: 2,
    pieces: { domesticated: [{ kind: "grains", at: "0,1" }] },
  },
];
