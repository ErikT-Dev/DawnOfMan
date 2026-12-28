import type { ReactElement } from "react";
import type { UnitView } from "../../shared/UnitView";
import type { MapArt } from "./MapArt";
import { PIECE_RENDER_ORDER } from "./PIECE_RENDER_ORDER";
import { PieceMarker } from "./PieceMarker";
import type { PieceOfTribe } from "./PieceOfTribe";
import { PAINTED_PLACES } from "./paintings/PAINTED_PLACES";
import { PaintedPicture } from "./paintings/PaintedPicture";
import { unitPaintingOf } from "./paintings/unitPaintingOf";
import { unitModelNameOf } from "./unitModelNameOf";

type Props = PieceOfTribe &
  MapArt & {
    readonly unit: UnitView;
    readonly isAlone: boolean;
  };

export function UnitPiece(props: Props): ReactElement {
  const { seat, unit, isAlone, place, models, paintings, onChoose } = props;
  const painting = unitPaintingOf(paintings, seat, unit);
  if (painting !== null) {
    return (
      <group renderOrder={PIECE_RENDER_ORDER}>
        <PaintedPicture
          at={unit.at}
          painting={painting}
          place={isAlone ? PAINTED_PLACES.humanAlone : PAINTED_PLACES.humanBesideAnotherPiece}
          layerOrder={PIECE_RENDER_ORDER}
        />
      </group>
    );
  }
  return (
    <PieceMarker
      seat={seat}
      at={unit.at}
      place={place}
      model={models?.[unitModelNameOf(unit)] ?? null}
      onChoose={onChoose}
    />
  );
}
