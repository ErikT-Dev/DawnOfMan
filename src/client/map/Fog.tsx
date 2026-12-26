import { useMemo, type ReactElement } from "react";
import {
  CustomBlending,
  OneFactor,
  OneMinusSrcAlphaFactor,
  SrcAlphaFactor,
  Vector2,
  type ShaderMaterialParameters,
} from "three";
import type { HexView } from "../../shared/HexView";
import { FOG_AREA } from "./FOG_AREA";
import { FOG_SHADER } from "./FOG_SHADER";
import { TILE_TOP } from "./TILE_TOP";
import { useFogMask } from "./useFogMask";
import { useFogSwirls } from "./useFogSwirls";

type Props = {
  readonly hexes: ReadonlyArray<HexView>;
};

const FOG_HEIGHT = TILE_TOP + 0.03;
const FOG_RENDER_ORDER = 0.2;
const MATERIAL: ShaderMaterialParameters = {
  vertexShader: FOG_SHADER.vertex,
  fragmentShader: FOG_SHADER.fog,
  depthWrite: false,
  blending: CustomBlending,
  blendSrc: SrcAlphaFactor,
  blendDst: OneMinusSrcAlphaFactor,
  blendSrcAlpha: OneFactor,
  blendDstAlpha: OneMinusSrcAlphaFactor,
};

export function Fog({ hexes }: Props): ReactElement {
  const swirls = useFogSwirls();
  const mask = useFogMask(hexes);
  const material = useMemo<[ShaderMaterialParameters]>(
    () => [
      {
        ...MATERIAL,
        uniforms: {
          area: { value: new Vector2(FOG_AREA.width, FOG_AREA.height) },
          swirls: { value: swirls },
          mask: { value: mask },
        },
      },
    ],
    [swirls, mask],
  );
  return (
    <mesh
      position={[0, FOG_HEIGHT, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={FOG_RENDER_ORDER}
    >
      <planeGeometry args={[FOG_AREA.width, FOG_AREA.height]} />
      <shaderMaterial args={material} />
    </mesh>
  );
}
