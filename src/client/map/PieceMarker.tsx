import type { ThreeEvent } from "@react-three/fiber";
import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { Seat } from "../../shared/Seat";
import { hexCentre } from "../hexCentre";
import { playerColourToken } from "../playerColourToken";
import { readDesignToken } from "../readDesignToken";
import type { MapModel } from "./MapModel";
import { ModelMeshes } from "./ModelMeshes";
import { PIECE_RENDER_ORDER } from "./PIECE_RENDER_ORDER";
import { TILE_TOP } from "./TILE_TOP";

type Props = {
  readonly seat: Seat;
  readonly at: HexKey;
  readonly place: readonly [number, number];
  readonly model: MapModel | null;
  readonly onChoose: ((at: HexKey) => void) | null;
};

export function PieceMarker({ seat, at, place, model, onChoose }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  const [placeX, placeZ] = place;
  const colour = useMemo(() => readDesignToken(playerColourToken(seat)), [seat]);
  const clickable =
    onChoose === null
      ? {}
      : {
          onClick: (event: ThreeEvent<MouseEvent>) => {
            event.stopPropagation();
            onChoose(at);
          },
        };
  return (
    <group
      {...clickable}
      position={[x + placeX, TILE_TOP, z + placeZ]}
      renderOrder={PIECE_RENDER_ORDER}
    >
      {model === null ? (
        <mesh position={[0, 0.15, 0]}>
          <coneGeometry args={[0.12, 0.3, 12]} />
          <meshLambertMaterial color={colour} />
        </mesh>
      ) : (
        <ModelMeshes model={model} tribeColour={colour} />
      )}
    </group>
  );
}
