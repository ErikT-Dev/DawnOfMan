import { useMemo, type ReactElement } from "react";
import { DoubleSide, type MeshLambertMaterialParameters } from "three";
import type { BasketFilling } from "./BasketFilling";
import { basketShape } from "./basketShape";
import { GroundShadow } from "./GroundShadow";
import { jitterOf } from "./jitterOf";
import type { TileSpot } from "./TileSpot";

type Props = {
  readonly filling: BasketFilling;
  readonly seed: number;
  readonly spot: TileSpot;
  readonly size: number;
  readonly renderOrder: number;
};

const BASKET_BOTTOM = 0.12;
const LEAN_TO_CAMERA = -0.38;
const SHADOW_SIZE = 0.24;
const WOVEN: [MeshLambertMaterialParameters] = [
  { vertexColors: true, emissive: "#1a1208", flatShading: true, side: DoubleSide },
];

export function Basket({ filling, seed, spot, size, renderOrder }: Props): ReactElement {
  const shape = useMemo(() => basketShape(filling, seed), [filling, seed]);
  return (
    <>
      <GroundShadow
        spot={{ x: spot.x + 0.05 * size, z: spot.z + 0.03 * size }}
        size={[SHADOW_SIZE * size, SHADOW_SIZE * size]}
      />
      <mesh
        geometry={shape}
        position={[spot.x, BASKET_BOTTOM, spot.z]}
        rotation={[LEAN_TO_CAMERA, seed, 0.05 - 0.1 * jitterOf(seed)]}
        scale={size}
        renderOrder={renderOrder}
      >
        <meshLambertMaterial args={WOVEN} />
      </mesh>
    </>
  );
}
