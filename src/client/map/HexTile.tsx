import type { ReactElement } from "react";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import type { Settlement } from "../../shared/Settlement";
import { hexCentre } from "../hexCentre";
import { clearRimOf } from "./events/clearRimOf";
import { EventScenery } from "./events/EventScenery";
import { ExhaustionCounterMarker } from "./ExhaustionCounterMarker";
import type { HexBoard } from "./HexBoard";
import { HexBoardWithBadges } from "./HexBoardWithBadges";
import { HexOutlines } from "./HexOutlines";
import type { MapModel } from "./MapModel";
import type { MapModelPart } from "./MapModelPart";
import { boardPaintingNameOf } from "./paintings/boardPaintingNameOf";
import type { MapPaintings } from "./paintings/MapPaintings";
import { PaintedTile } from "./paintings/PaintedTile";
import { PaintedTileBase } from "./paintings/PaintedTileBase";
import { settlementPaintingOf } from "./paintings/settlementPaintingOf";
import { TileShape } from "./TileShape";
import { TILE_TOP } from "./TILE_TOP";

type SettledBy = { readonly seat: Seat; readonly settlement: Settlement };

type Props = {
  readonly hex: FaceUpHexView;
  readonly model: MapModel | null;
  readonly painting: MapModelPart | null;
  readonly paintings: MapPaintings | null;
  readonly board: HexBoard | null;
  readonly settled: SettledBy | null;
  readonly isSelected: boolean;
  readonly onChoose: (at: HexKey) => void;
};

const TILE_RADIUS = 0.94;

function drawnOutlineOf(paintings: MapPaintings | null, settled: SettledBy | null): Seat | null {
  if (settled === null) {
    return null;
  }
  const isPainted = settlementPaintingOf(paintings, settled.seat, settled.settlement) !== null;
  return isPainted ? null : settled.seat;
}

export function HexTile(props: Props): ReactElement {
  const { hex, model, painting, paintings, board, settled, isSelected, onChoose } = props;
  const [x, z] = hexCentre(hex.at);
  const eventTile = {
    at: hex.at,
    isOccupied: board !== null && board.occupant !== null,
    isExhausted: hex.exhaustedBy !== null,
    clearRim: clearRimOf(settled !== null, isSelected),
  };
  return (
    <>
      {painting === null ? null : <PaintedTile at={hex.at} land={hex.land} painting={painting} />}
      <group position={[x, 0, z]}>
        <group
          onClick={(event) => {
            event.stopPropagation();
            onChoose(hex.at);
          }}
        >
          {painting === null ? (
            <TileShape hex={hex} model={model} radius={TILE_RADIUS} />
          ) : (
            <PaintedTileBase />
          )}
        </group>
        <HexOutlines
          radius={TILE_RADIUS}
          settledBy={drawnOutlineOf(paintings, settled)}
          isSelected={isSelected}
        />
        {hex.eventSpot === null ? null : <EventScenery spot={hex.eventSpot} tile={eventTile} />}
        {hex.exhaustedBy === null ? null : (
          <ExhaustionCounterMarker seat={hex.exhaustedBy} height={TILE_TOP + 0.04} />
        )}
        {board === null ? null : (
          <HexBoardWithBadges
            board={board}
            painting={paintings?.[boardPaintingNameOf(board.occupant)] ?? null}
            height={TILE_TOP + 0.01}
            onChoose={onChoose}
          />
        )}
      </group>
    </>
  );
}
