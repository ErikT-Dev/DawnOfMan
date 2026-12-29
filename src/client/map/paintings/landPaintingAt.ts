import type { HexView } from "../../../shared/HexView";
import type { PlayerView } from "../../../shared/PlayerView";
import { domesticationOnHex } from "../../domesticationOnHex";
import { settlementOnHex } from "../../settlementOnHex";
import type { MapModelPart } from "../MapModelPart";
import { frontPaintingNameOf } from "./frontPaintingNameOf";
import { landPaintingNameOf } from "./landPaintingNameOf";
import type { LandPaintingPart } from "./LandPaintingPart";
import type { MapPaintings } from "./MapPaintings";
import { paintingNameOnHex } from "./paintingNameOnHex";

export function landPaintingAt(
  paintings: MapPaintings | null,
  view: PlayerView,
  hex: HexView,
  part: LandPaintingPart = "whole",
): MapModelPart | null {
  const isMiddleTaken =
    settlementOnHex(view, hex.at) !== null || domesticationOnHex(view, hex.at) !== null;
  const name = landPaintingNameOf(hex, isMiddleTaken);
  if (name === null) {
    return null;
  }
  const picture = part === "whole" ? name : frontPaintingNameOf(name);
  return paintings?.[paintingNameOnHex(hex, picture)] ?? null;
}
