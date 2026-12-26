import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { readDesignToken } from "../readDesignToken";
import { FOUND_TILE_RENDER_ORDERS } from "./FOUND_TILE_RENDER_ORDERS";
import { overlayMaterial } from "./overlayMaterial";
import { TILE_TOP } from "./TILE_TOP";

type Props = {
  readonly at: HexKey;
  readonly isFound: boolean;
};

const HEIGHT = TILE_TOP + 0.05;
const POINT_UP = Math.PI / 2;
const GLOW_OPACITY = 0.45;
const SHADE_OPACITY = 0.62;

export function FoundTile({ at, isFound }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  const materials = useMemo(
    () => ({
      glow: overlayMaterial(readDesignToken("--colour-found-glow"), GLOW_OPACITY),
      edge: overlayMaterial(readDesignToken("--colour-found-edge"), 1),
      shade: overlayMaterial(readDesignToken("--colour-not-found"), SHADE_OPACITY),
    }),
    [],
  );
  return (
    <group position={[x, HEIGHT, z]} rotation={[-Math.PI / 2, 0, 0]}>
      {isFound ? (
        <>
          <mesh renderOrder={FOUND_TILE_RENDER_ORDERS.glow}>
            <ringGeometry args={[0.8, 1.02, 6, 1, POINT_UP]} />
            <meshBasicMaterial args={materials.glow} />
          </mesh>
          <mesh renderOrder={FOUND_TILE_RENDER_ORDERS.edge}>
            <ringGeometry args={[0.88, 0.97, 6, 1, POINT_UP]} />
            <meshBasicMaterial args={materials.edge} />
          </mesh>
        </>
      ) : (
        <mesh renderOrder={FOUND_TILE_RENDER_ORDERS.shade}>
          <circleGeometry args={[1, 6, POINT_UP]} />
          <meshBasicMaterial args={materials.shade} />
        </mesh>
      )}
    </group>
  );
}
