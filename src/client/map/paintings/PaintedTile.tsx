import type { ReactElement } from "react";
import type { HexKey } from "../../../shared/HexKey";
import type { LandType } from "../../../shared/LandType";
import type { MapModelPart } from "../MapModelPart";
import { PAINTED_PLACES } from "./PAINTED_PLACES";
import { PaintedPicture } from "./PaintedPicture";
import { PAINTING_RENDER_ORDERS } from "./PAINTING_RENDER_ORDERS";

type Props = {
  readonly at: HexKey;
  readonly land: LandType;
  readonly painting: MapModelPart;
};

export function PaintedTile({ at, land, painting }: Props): ReactElement {
  return (
    <PaintedPicture
      at={at}
      painting={painting}
      place={PAINTED_PLACES.wholeTile}
      layerOrder={land === "Sea" ? PAINTING_RENDER_ORDERS.sea : PAINTING_RENDER_ORDERS.land}
    />
  );
}
