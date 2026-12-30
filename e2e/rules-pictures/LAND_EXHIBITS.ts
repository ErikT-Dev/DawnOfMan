import type { HexKey } from "../../src/shared/HexKey";
import type { LandType } from "../../src/shared/LandType";
import type { MapExhibit } from "./MapExhibit";

function landExhibit(at: HexKey, land: LandType): MapExhibit {
  return { at, name: land, land, extra: null, seat: 1, pieces: {} };
}

export const LAND_EXHIBITS: ReadonlyArray<MapExhibit> = [
  landExhibit("-3,-1", "Forest"),
  landExhibit("-1,-1", "Jungle"),
  landExhibit("1,-1", "Meadows"),
  landExhibit("3,-1", "Shrublands"),
  landExhibit("5,-1", "Wetlands"),
  landExhibit("-4,1", "Highlands"),
  landExhibit("-2,1", "Taiga"),
  landExhibit("0,1", "Tundra"),
  landExhibit("2,1", "Mountain Belt"),
  landExhibit("4,1", "Sea"),
];
