import type { MapArt } from "./MapArt";
import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import type { Seat } from "../../shared/Seat";
import { settlementOnHex } from "../settlementOnHex";
import { unitOnHex } from "../unitOnHex";
import { DomesticationPiece } from "./DomesticationPiece";
import type { HexPiece } from "./HexPiece";
import { PiecesOverTiles } from "./PiecesOverTiles";
import { piecePlaceOf } from "./piecePlaceOf";
import { SettlementPiece } from "./SettlementPiece";
import { UnitPiece } from "./UnitPiece";

type Props = MapArt & {
  readonly view: PlayerView;
  readonly onChoose: ((at: HexKey) => void) | null;
};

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

export function MapPieces({ view, models, paintings, onChoose }: Props): ReactElement {
  return (
    <>
      <PiecesOverTiles />
      {view.tribes.flatMap((tribe) =>
        tribe.settlements.map((settlement) => (
          <SettlementPiece
            key={`settlement ${settlement.at}`}
            seat={tribe.seat}
            settlement={settlement}
            place={placeOf(view, "settlement", settlement.at)}
            models={models}
            paintings={paintings}
            onChoose={onChoose}
          />
        )),
      )}
      {view.tribes.flatMap((tribe) =>
        tribe.domesticated.map((domesticated) => (
          <DomesticationPiece
            key={`${tribe.seat} ${domesticated.kind}`}
            seat={tribe.seat}
            domesticated={domesticated}
            rank={domesticationRank(view, tribe.seat, domesticated.at)}
            isBesideASettlement={settlementOnHex(view, domesticated.at) !== null}
            place={placeOf(
              view,
              "domestication",
              domesticated.at,
              domesticationRank(view, tribe.seat, domesticated.at),
            )}
            models={models}
            paintings={paintings}
            onChoose={onChoose}
          />
        )),
      )}
      {view.tribes.flatMap((tribe) =>
        tribe.units.map((unit) => (
          <UnitPiece
            key={`unit ${unit.at}`}
            seat={tribe.seat}
            unit={unit}
            isAlone={piecesOnHex(view, unit.at).length === 1}
            place={placeOf(view, "unit", unit.at)}
            models={models}
            paintings={paintings}
            onChoose={onChoose}
          />
        )),
      )}
    </>
  );
}
