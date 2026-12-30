import type { ReactElement } from "react";
import type { HexKey } from "../../../shared/HexKey";
import type { MapPaintings } from "../paintings/MapPaintings";
import { PaintedPicture } from "../paintings/PaintedPicture";
import type { PlacedEventPart } from "./PlacedEventPart";

type Props = {
  readonly at: HexKey;
  readonly part: PlacedEventPart;
  readonly paintings: MapPaintings | null;
  readonly layerOrder: number;
};

export function EventPainting({ at, part, paintings, layerOrder }: Props): ReactElement | null {
  const painting = paintings?.[part.painting];
  return painting === undefined ? null : (
    <PaintedPicture
      at={at}
      painting={painting}
      place={part.place}
      isMirrored={part.isMirrored}
      layerOrder={layerOrder}
    />
  );
}
