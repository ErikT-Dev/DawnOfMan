import type { ReactElement } from "react";
import type { HexKey } from "../../../shared/HexKey";
import type { PlayerView } from "../../../shared/PlayerView";
import type { CoastPiece } from "../CoastPiece";
import { coastOrderOf } from "./coastOrderOf";
import { landPaintingAt } from "./landPaintingAt";
import type { MapPaintings } from "./MapPaintings";
import { PAINTED_PLACES } from "./PAINTED_PLACES";
import { PaintedPicture } from "./PaintedPicture";
import { paintingNameOnHex } from "./paintingNameOnHex";
import { PAINTING_RENDER_ORDERS } from "./PAINTING_RENDER_ORDERS";

type Props = {
  readonly view: PlayerView;
  readonly pieces: ReadonlyArray<CoastPiece>;
  readonly paintings: MapPaintings | null;
};

function beachesOf(pieces: ReadonlyArray<CoastPiece>): ReadonlySet<HexKey> {
  return new Set(pieces.filter(({ layer }) => layer === "beach").map(({ at }) => at));
}

export function PaintedCoast({ view, pieces, paintings }: Props): ReactElement {
  const beaches = beachesOf(pieces);
  return (
    <>
      {pieces.map((piece) => {
        const { at, painting } = piece;
        const hex = view.hexes.find((candidate) => candidate.at === at);
        const picture = paintings?.[paintingNameOnHex(hex, painting)];
        return picture === undefined ? null : (
          <PaintedPicture
            key={`${at} ${painting}`}
            at={at}
            painting={picture}
            place={PAINTED_PLACES.wholeTile}
            layerOrder={coastOrderOf(piece)}
          />
        );
      })}
      {view.hexes
        .filter(({ at }) => beaches.has(at))
        .map((hex) => {
          const front = landPaintingAt(paintings, view, hex, "front");
          return front === null ? null : (
            <PaintedPicture
              key={hex.at}
              at={hex.at}
              painting={front}
              place={PAINTED_PLACES.wholeTile}
              layerOrder={PAINTING_RENDER_ORDERS.frontOfLand}
            />
          );
        })}
    </>
  );
}
