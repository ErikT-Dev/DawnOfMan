import type { ReactElement } from "react";
import type { MapArt } from "./MapArt";
import type { PieceOfTribe } from "./PieceOfTribe";
import { PieceMarker } from "./PieceMarker";
import type { Settlement } from "../../shared/Settlement";
import { PAINTED_PLACES } from "./paintings/PAINTED_PLACES";
import { PaintedPicture } from "./paintings/PaintedPicture";
import { PAINTING_RENDER_ORDERS } from "./paintings/PAINTING_RENDER_ORDERS";
import { settlementPaintingOf } from "./paintings/settlementPaintingOf";

type Props = PieceOfTribe &
  MapArt & {
    readonly settlement: Settlement;
  };

export function SettlementPiece(props: Props): ReactElement {
  const { seat, settlement, place, models, paintings, onChoose } = props;
  const painting = settlementPaintingOf(paintings, seat, settlement);
  if (painting !== null) {
    return (
      <PaintedPicture
        at={settlement.at}
        painting={painting}
        place={PAINTED_PLACES.wholeTile}
        layerOrder={PAINTING_RENDER_ORDERS.settlement}
      />
    );
  }
  return (
    <PieceMarker
      seat={seat}
      at={settlement.at}
      place={place}
      model={models?.[settlement.level] ?? null}
      onChoose={onChoose}
    />
  );
}
