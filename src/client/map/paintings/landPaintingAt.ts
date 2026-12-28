import type { HexView } from "../../../shared/HexView";
import type { PlayerView } from "../../../shared/PlayerView";
import { domesticationOnHex } from "../../domesticationOnHex";
import { settlementOnHex } from "../../settlementOnHex";
import type { MapModelPart } from "../MapModelPart";
import { landPaintingNameOf } from "./landPaintingNameOf";
import type { MapPaintings } from "./MapPaintings";

export function landPaintingAt(
  paintings: MapPaintings | null,
  view: PlayerView,
  hex: HexView,
): MapModelPart | null {
  const isMiddleTaken =
    settlementOnHex(view, hex.at) !== null || domesticationOnHex(view, hex.at) !== null;
  const name = landPaintingNameOf(hex, isMiddleTaken);
  return name === null ? null : (paintings?.[name] ?? null);
}
