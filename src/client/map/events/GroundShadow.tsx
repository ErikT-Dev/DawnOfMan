import type { ReactElement } from "react";
import type { MeshBasicMaterialParameters } from "three";
import { TILE_TOP } from "../TILE_TOP";
import { EVENT_RENDER_ORDERS } from "./EVENT_RENDER_ORDERS";
import { TILE_TURNS } from "./TILE_TURNS";
import type { TileSpot } from "./TileSpot";

type Props = {
  readonly spot: TileSpot;
  readonly size: readonly [number, number];
};

const SHADOW_HEIGHT = TILE_TOP + 0.025;
const SHADOW: [MeshBasicMaterialParameters] = [
  { color: "#10150f", transparent: true, opacity: 0.33, depthWrite: false },
];

export function GroundShadow({ spot, size }: Props): ReactElement {
  return (
    <mesh
      position={[spot.x, SHADOW_HEIGHT, spot.z]}
      rotation={[TILE_TURNS.flat, 0, 0]}
      scale={[size[0], size[1], 1]}
      renderOrder={EVENT_RENDER_ORDERS.shadow}
    >
      <circleGeometry args={[1, 16]} />
      <meshBasicMaterial args={SHADOW} />
    </mesh>
  );
}
