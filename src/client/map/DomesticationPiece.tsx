import type { ReactElement } from "react";
import type { DomesticatedHex } from "../../shared/DomesticatedHex";
import { DOMESTICATION_MODEL_NAMES } from "./DOMESTICATION_MODEL_NAMES";
import type { MapArt } from "./MapArt";
import { PieceMarker } from "./PieceMarker";
import type { PieceOfTribe } from "./PieceOfTribe";
import { DOMESTICATION_PLACES } from "./paintings/DOMESTICATION_PLACES";
import { flagPlaceOf } from "./paintings/flagPlaceOf";
import { PaintedPicture } from "./paintings/PaintedPicture";
import { PAINTING_RENDER_ORDERS } from "./paintings/PAINTING_RENDER_ORDERS";
import { piecePaintingNameOf } from "./paintings/piecePaintingNameOf";

type Props = PieceOfTribe &
  MapArt & {
    readonly domesticated: DomesticatedHex;
    readonly rank: number;
    readonly isBesideASettlement: boolean;
  };

export function DomesticationPiece(props: Props): ReactElement {
  const { seat, domesticated, rank, isBesideASettlement } = props;
  const { place, models, paintings, onChoose } = props;
  const { at, kind } = domesticated;
  const name = DOMESTICATION_MODEL_NAMES[kind];
  const painting = paintings?.[name];
  const flag = paintings?.[piecePaintingNameOf("flag", seat)];
  if (painting === undefined || flag === undefined) {
    return (
      <PieceMarker
        seat={seat}
        at={at}
        place={place}
        model={models?.[name] ?? null}
        onChoose={onChoose}
      />
    );
  }
  return (
    <>
      {rank === 0 ? (
        <PaintedPicture
          at={at}
          painting={painting}
          place={DOMESTICATION_PLACES[isBesideASettlement ? "besideASettlement" : "alone"]}
          layerOrder={PAINTING_RENDER_ORDERS.domestication}
        />
      ) : null}
      <PaintedPicture
        at={at}
        painting={flag}
        place={flagPlaceOf(kind, rank, isBesideASettlement)}
        layerOrder={PAINTING_RENDER_ORDERS.flags[rank] ?? PAINTING_RENDER_ORDERS.domestication}
      />
    </>
  );
}
