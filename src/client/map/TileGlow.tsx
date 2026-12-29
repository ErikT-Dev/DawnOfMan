import { useMemo, type ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import { hexCentre } from "../hexCentre";
import { tileOrderOf } from "./paintings/tileOrderOf";
import { TILE_TOP } from "./TILE_TOP";
import { TORCH_LOOKS } from "./TORCH_LOOKS";
import { torchMaterial } from "./torchMaterial";

type Props = {
  readonly at: HexKey;
  readonly look: keyof typeof TORCH_LOOKS;
  readonly edgesOutside: number;
  readonly layerOrder: number;
};

const EDGE_WIDTH = 16;
const HEIGHT = TILE_TOP + 0.05;
const SIZE = [2.08, 2.4] as const;

export function TileGlow({ at, look, edgesOutside, layerOrder }: Props): ReactElement {
  const [x, z] = hexCentre(at);
  const material = useMemo(
    () => torchMaterial(TORCH_LOOKS[look], { centre: [x, z], inset: edgesOutside * EDGE_WIDTH }),
    [look, x, z, edgesOutside],
  );
  return (
    <mesh
      position={[x, HEIGHT, z]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={layerOrder + tileOrderOf(at)}
    >
      <planeGeometry args={[...SIZE]} />
      <shaderMaterial args={material} />
    </mesh>
  );
}
