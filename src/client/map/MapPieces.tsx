import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { domesticationOnHex } from "../domesticationOnHex";
import { settlementOnHex } from "../settlementOnHex";
import { unitOnHex } from "../unitOnHex";
import { DOMESTICATION_MODEL_NAMES } from "./DOMESTICATION_MODEL_NAMES";
import type { HexPiece } from "./HexPiece";
import type { MapModel } from "./MapModel";
import type { MapModels } from "./MapModels";
import { PieceMarker } from "./PieceMarker";
import { piecePlaceOf } from "./piecePlaceOf";
import { unitModelNameOf } from "./unitModelNameOf";

type Props = {
  readonly view: PlayerView;
  readonly models: MapModels | null;
  readonly onChoose: (at: HexKey) => void;
};

function modelNamed(models: MapModels | null, name: string): MapModel | null {
  return models === null ? null : (models[name] ?? null);
}

function piecesOnHex(view: PlayerView, at: HexKey): ReadonlyArray<HexPiece> {
  const found: ReadonlyArray<readonly [HexPiece, boolean]> = [
    ["settlement", settlementOnHex(view, at) !== null],
    ["domestication", domesticationOnHex(view, at) !== null],
    ["unit", unitOnHex(view, at) !== null],
  ];
  return found.filter(([, isOnHex]) => isOnHex).map(([piece]) => piece);
}

function placeOf(view: PlayerView, piece: HexPiece, at: HexKey): readonly [number, number] {
  return piecePlaceOf(piece, piecesOnHex(view, at));
}

export function MapPieces({ view, models, onChoose }: Props): ReactElement {
  return (
    <>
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
            place={placeOf(view, "domestication", domesticated.at)}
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
