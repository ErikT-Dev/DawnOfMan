import { useMemo, type ReactElement } from "react";
import { Vector2, type ShaderMaterialParameters } from "three";
import type { HexView } from "../../shared/HexView";
import { discoveredHexesOf } from "./discoveredHexesOf";
import { discoveredLandOf } from "./discoveredLandOf";
import { FOG_AREA } from "./FOG_AREA";
import { FOG_SHADER } from "./FOG_SHADER";
import { FOG_SPREAD } from "./FOG_SPREAD";
import { OVERLAY_BLENDING } from "./OVERLAY_BLENDING";
import { PAINTING_RENDER_ORDERS } from "./paintings/PAINTING_RENDER_ORDERS";
import { TILE_TOP } from "./TILE_TOP";
import { useFogMask } from "./useFogMask";
import { useFogSwirls } from "./useFogSwirls";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
};

const FOG_HEIGHT = TILE_TOP + 0.03;
const MATERIAL: ShaderMaterialParameters = {
  vertexShader: FOG_SHADER.vertex,
  fragmentShader: FOG_SHADER.fog,
  ...OVERLAY_BLENDING,
};

export function Fog({ hexes }: Props): ReactElement {
  const swirls = useFogSwirls();
  const discovered = useMemo(() => discoveredHexesOf(hexes), [hexes]);
  const land = useMemo(() => discoveredLandOf(hexes), [hexes]);
  const discoveredMask = useFogMask(discovered);
  const landMask = useFogMask(land);
  const material = useMemo<[ShaderMaterialParameters]>(
    () => [
      {
        ...MATERIAL,
        uniforms: {
          area: { value: new Vector2(FOG_AREA.width, FOG_AREA.height) },
          swirls: { value: swirls },
          discoveredMask: { value: discoveredMask },
          landMask: { value: landMask },
        },
      },
    ],
    [swirls, discoveredMask, landMask],
  );
  return (
    <mesh
      position={[0, FOG_HEIGHT, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={PAINTING_RENDER_ORDERS.fog}
    >
      <planeGeometry args={[FOG_SPREAD, FOG_SPREAD]} />
      <shaderMaterial args={material} />
    </mesh>
  );
}
