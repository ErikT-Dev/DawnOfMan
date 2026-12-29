import type { ReactElement } from "react";
import type { UnitView } from "../../shared/UnitView";
import { PIECE_RENDER_ORDER } from "./PIECE_RENDER_ORDER";
import { PieceMarker } from "./PieceMarker";
import type { PieceOfTribe } from "./PieceOfTribe";
import { PaintedPicture } from "./paintings/PaintedPicture";
import { unitPaintingOf } from "./paintings/unitPaintingOf";
import { unitPlaceOf } from "./paintings/unitPlaceOf";

type Props = PieceOfTribe & {
  readonly unit: UnitView;
  readonly isAlone: boolean;
};

export function UnitPiece(props: Props): ReactElement {
  const { seat, unit, isAlone, place, paintings, onChoose } = props;
  const painting = unitPaintingOf(paintings, seat, unit);
  if (painting !== null) {
    return (
      <group renderOrder={PIECE_RENDER_ORDER}>
        <PaintedPicture
          at={unit.at}
          painting={painting}
          place={unitPlaceOf(unit.kind, isAlone)}
          layerOrder={PIECE_RENDER_ORDER}
        />
      </group>
    );
  }
  return <PieceMarker seat={seat} at={unit.at} place={place} onChoose={onChoose} />;
}
