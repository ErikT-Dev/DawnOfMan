import { useMemo, type ReactElement } from "react";
import { Vector2, type ShaderMaterialParameters } from "three";
import type { HexView } from "../../shared/HexView";
import { discoveredLandOf } from "./discoveredLandOf";
import { FOG_AREA } from "./FOG_AREA";
import { FOG_SHADER } from "./FOG_SHADER";
import { foggedHexesOf } from "./foggedHexesOf";
import { OVERLAY_BLENDING } from "./OVERLAY_BLENDING";
import { PAINTING_RENDER_ORDERS } from "./paintings/PAINTING_RENDER_ORDERS";
import { SeaEnd } from "./SeaEnd";
import { outermostSeaOf } from "./outermostSeaOf";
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
  const fogged = useMemo(() => foggedHexesOf(hexes), [hexes]);
  const land = useMemo(() => discoveredLandOf(hexes), [hexes]);
  const outermostSea = useMemo(() => outermostSeaOf(hexes), [hexes]);
  const mask = useFogMask(fogged);
  const landMask = useFogMask(land);
  const material = useMemo<[ShaderMaterialParameters]>(
    () => [
      {
        ...MATERIAL,
        uniforms: {
          area: { value: new Vector2(FOG_AREA.width, FOG_AREA.height) },
          swirls: { value: swirls },
          mask: { value: mask },
          landMask: { value: landMask },
        },
      },
    ],
    [swirls, mask, landMask],
  );
  return (
    <>
      {outermostSea.length === 0 ? null : <SeaEnd outermostSea={outermostSea} swirls={swirls} />}
      <mesh
        position={[0, FOG_HEIGHT, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        renderOrder={PAINTING_RENDER_ORDERS.fog}
      >
        <planeGeometry args={[FOG_AREA.width, FOG_AREA.height]} />
        <shaderMaterial args={material} />
      </mesh>
    </>
  );
}
