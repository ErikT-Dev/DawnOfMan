import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import type { Seat } from "../../shared/Seat";
import { settlementOnHex } from "../settlementOnHex";
import { unitOnHex } from "../unitOnHex";
import { DOMESTICATION_MODEL_NAMES } from "./DOMESTICATION_MODEL_NAMES";
import type { HexPiece } from "./HexPiece";
import type { MapModel } from "./MapModel";
import type { MapModels } from "./MapModels";
import { PieceMarker } from "./PieceMarker";
import { PiecesOverTiles } from "./PiecesOverTiles";
import { piecePlaceOf } from "./piecePlaceOf";
import { unitModelNameOf } from "./unitModelNameOf";

type Props = {
  readonly view: PlayerView;
  readonly models: MapModels | null;
  readonly onChoose: ((at: HexKey) => void) | null;
};

function modelNamed(models: MapModels | null, name: string): MapModel | null {
  return models === null ? null : (models[name] ?? null);
}

function piecesOnHex(view: PlayerView, at: HexKey): ReadonlyArray<HexPiece> {
  const domestications = view.tribes.flatMap((tribe) =>
    tribe.domesticated.filter((domesticated) => domesticated.at === at),
  );
  return [
    ...(settlementOnHex(view, at) === null ? [] : ["settlement" as const]),
    ...domestications.map(() => "domestication" as const),
    ...(unitOnHex(view, at) === null ? [] : ["unit" as const]),
  ];
}

function placeOf(
  view: PlayerView,
  piece: HexPiece,
  at: HexKey,
  rank = 0,
): readonly [number, number] {
  const pieces = piecesOnHex(view, at);
  return piecePlaceOf(pieces.indexOf(piece) + rank, pieces);
}

function domesticationRank(view: PlayerView, seat: Seat, at: HexKey): number {
  return view.tribes
    .filter((tribe) => tribe.seat < seat)
    .filter((tribe) => tribe.domesticated.some((domesticated) => domesticated.at === at)).length;
}

export function MapPieces({ view, models, onChoose }: Props): ReactElement {
  return (
    <>
      <PiecesOverTiles />
      {view.tribes.flatMap((tribe) =>
        tribe.settlements.map((settlement) => (
          <PieceMarker
            key={`settlement ${settlement.at}`}
            seat={tribe.seat}
            at={settlement.at}
            place={placeOf(view, "settlement", settlement.at)}
            model={modelNamed(models, settlement.level)}
            onChoose={onChoose}
          />
        )),
      )}
      {view.tribes.flatMap((tribe) =>
        tribe.domesticated.map((domesticated) => (
          <PieceMarker
            key={`${tribe.seat} ${domesticated.kind}`}
            seat={tribe.seat}
            at={domesticated.at}
            place={placeOf(
              view,
              "domestication",
              domesticated.at,
              domesticationRank(view, tribe.seat, domesticated.at),
            )}
            model={modelNamed(models, DOMESTICATION_MODEL_NAMES[domesticated.kind])}
            onChoose={onChoose}
          />
        )),
      )}
      {view.tribes.flatMap((tribe) =>
        tribe.units.map((unit) => (
          <PieceMarker
            key={`unit ${unit.at}`}
            seat={tribe.seat}
            at={unit.at}
            place={placeOf(view, "unit", unit.at)}
            model={modelNamed(models, unitModelNameOf(unit))}
            onChoose={onChoose}
          />
        )),
      )}
    </>
  );
}
