import type { ReactElement } from "react";
import type { HexKey } from "../../../shared/HexKey";
import type { MapModelPart } from "../MapModelPart";
import { PAINTED_PLACES } from "./PAINTED_PLACES";
import { PaintedPicture } from "./PaintedPicture";
import { PAINTING_RENDER_ORDERS } from "./PAINTING_RENDER_ORDERS";

type Props = {
  readonly at: HexKey;
  readonly painting: MapModelPart;
};

export function PaintedTile({ at, painting }: Props): ReactElement {
  return (
    <PaintedPicture
      at={at}
      painting={painting}
      place={PAINTED_PLACES.wholeTile}
      layerOrder={PAINTING_RENDER_ORDERS.land}
    />
  );
}
