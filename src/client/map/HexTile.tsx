import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { HexView } from "../../shared/HexView";
import { hexCentre } from "../hexCentre";
import { hexColourToken } from "../hexColourToken";
import { readDesignToken } from "../readDesignToken";
import { EventSpotOutline } from "./EventSpotOutline";
import { ExhaustionCounterMarker } from "./ExhaustionCounterMarker";

type Props = {
  readonly hex: HexView;
  readonly isSelected: boolean;
  readonly onChoose: (at: HexKey) => void;
};

const TILE_RADIUS = 0.94;
const TILE_HEIGHT = 0.2;
const OUTLINE_GAP = 0.12;

export function HexTile({ hex, isSelected, onChoose }: Props): ReactElement {
  const [x, z] = hexCentre(hex.at);
  const colourToken = hexColourToken(hex);
  const colour = useMemo(() => readDesignToken(colourToken), [colourToken]);
  const selectedColour = useMemo(() => readDesignToken("--colour-heading"), []);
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
      {isSelected ? (
        <mesh position={[0, TILE_HEIGHT / 2 + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[TILE_RADIUS - 0.2, TILE_RADIUS, 6, 1, Math.PI / 2]} />
          <meshBasicMaterial color={selectedColour} />
        </mesh>
      ) : null}
      {hex.kind === "face_up"
        ? hex.eventSpots.map((spot, index) => (
            <EventSpotOutline
              key={spot}
              spot={spot}
              radius={TILE_RADIUS - OUTLINE_GAP * (index + 1)}
              height={TILE_HEIGHT / 2 + 0.02}
            />
          ))
        : null}
      {hex.kind === "face_up" && hex.exhaustedBy !== null ? (
        <ExhaustionCounterMarker seat={hex.exhaustedBy} height={TILE_HEIGHT / 2 + 0.04} />
      ) : null}
    </group>
  );
}
