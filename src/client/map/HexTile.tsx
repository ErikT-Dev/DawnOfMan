import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { Seat } from "../../shared/Seat";
import { hexCentre } from "../hexCentre";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import { clearRimOf } from "./events/clearRimOf";
import { EventScenery } from "./events/EventScenery";
import { ExhaustionCounterMarker } from "./ExhaustionCounterMarker";
import type { HexBoard } from "./HexBoard";
import { HexBoardWithBadges } from "./HexBoardWithBadges";
import { HexRing } from "./HexRing";
import type { MapModel } from "./MapModel";
import { TileShape } from "./TileShape";
import { TILE_TOP } from "./TILE_TOP";

type Props = {
  readonly hex: FaceUpHexView;
  readonly model: MapModel | null;
  readonly board: HexBoard | null;
  readonly settledBy: Seat | null;
  readonly isSelected: boolean;
  readonly onChoose: (at: HexKey) => void;
};

const TILE_RADIUS = 0.94;
const SETTLEMENT_OUTLINE_WIDTH = 0.08;
const SELECTION_WIDTH = 0.2;

function useTokenColour(token: string): string {
  return useMemo(() => readDesignToken(token), [token]);
}

export function HexTile({
  hex,
  model,
  board,
  settledBy,
  isSelected,
  onChoose,
}: Props): ReactElement {
  const [x, z] = hexCentre(hex.at);
  const selectedColour = useTokenColour("--colour-selection");
  const settlementColour = useMemo(
    () => (settledBy === null ? null : readDesignToken(playerColourToken(settledBy))),
    [settledBy],
  );
  return (
    <group position={[x, 0, z]}>
      <group
        onClick={(event) => {
          event.stopPropagation();
          onChoose(hex.at);
        }}
      >
        <TileShape hex={hex} model={model} radius={TILE_RADIUS} />
      </group>
      {settlementColour === null ? null : (
        <HexRing
          radius={TILE_RADIUS}
          width={SETTLEMENT_OUTLINE_WIDTH}
          height={TILE_TOP + 0.005}
          colour={settlementColour}
        />
      )}
      {isSelected ? (
        <HexRing
          radius={TILE_RADIUS}
          width={SELECTION_WIDTH}
          height={TILE_TOP + 0.01}
          colour={selectedColour}
        />
      ) : null}
      {hex.eventSpot === null ? null : (
        <EventScenery
          spot={hex.eventSpot}
          tile={{
            at: hex.at,
            isOccupied: board !== null && board.occupant !== null,
            isExhausted: hex.exhaustedBy !== null,
            clearRim: clearRimOf(settledBy !== null, isSelected),
          }}
        />
      )}
      {hex.exhaustedBy === null ? null : (
        <ExhaustionCounterMarker seat={hex.exhaustedBy} height={TILE_TOP + 0.04} />
      )}
      {board === null ? null : (
        <HexBoardWithBadges board={board} height={TILE_TOP + 0.01} onChoose={onChoose} />
      )}
    </group>
  );
}
