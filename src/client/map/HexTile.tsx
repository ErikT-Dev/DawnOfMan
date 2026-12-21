import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import type { Seat } from "../../shared/Seat";
import { hexCentre } from "../hexCentre";
import { hexColourToken } from "../hexColourToken";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import { EventSpotOutline } from "./EventSpotOutline";
import { ExhaustionCounterMarker } from "./ExhaustionCounterMarker";
import type { HexBoard } from "./HexBoard";
import { HexBoardWithBadges } from "./HexBoardWithBadges";
import { HexRing } from "./HexRing";

type Props = {
  readonly hex: HexView;
  readonly board: HexBoard | null;
  readonly settledBy: Seat | null;
  readonly isSelected: boolean;
  readonly onChoose: (at: HexKey) => void;
};

const TILE_RADIUS = 0.94;
const TILE_HEIGHT = 0.2;
const TILE_TOP = TILE_HEIGHT / 2;
const OUTLINE_GAP = 0.12;
const SETTLEMENT_OUTLINE_WIDTH = 0.08;
const SELECTION_WIDTH = 0.2;

function useTokenColour(token: string): string {
  return useMemo(() => readDesignToken(token), [token]);
}

export function HexTile({ hex, board, settledBy, isSelected, onChoose }: Props): ReactElement {
  const [x, z] = hexCentre(hex.at);
  const colour = useTokenColour(hexColourToken(hex));
  const selectedColour = useTokenColour("--colour-selection");
  const settlementColour = useMemo(
    () => (settledBy === null ? null : readDesignToken(playerColourToken(settledBy))),
    [settledBy],
  );
  return (
    <group position={[x, 0, z]}>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onChoose(hex.at);
        }}
      >
        <cylinderGeometry args={[TILE_RADIUS, TILE_RADIUS, TILE_HEIGHT, 6]} />
        <meshLambertMaterial color={colour} />
      </mesh>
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
      {hex.kind === "face_up"
        ? hex.eventSpots.map((spot, index) => (
            <EventSpotOutline
              key={spot}
              spot={spot}
              radius={TILE_RADIUS - OUTLINE_GAP * (index + 1)}
              height={TILE_TOP + 0.02}
            />
          ))
        : null}
      {hex.kind === "face_up" && hex.exhaustedBy !== null ? (
        <ExhaustionCounterMarker seat={hex.exhaustedBy} height={TILE_TOP + 0.04} />
      ) : null}
      {board === null ? null : (
        <HexBoardWithBadges board={board} height={TILE_TOP + 0.01} onChoose={onChoose} />
      )}
    </group>
  );
}
