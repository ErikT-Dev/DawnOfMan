import { useMemo, type ReactElement } from "react";
import {
  CustomBlending,
  OneMinusSrcAlphaFactor,
  Vector2,
  ZeroFactor,
  type ShaderMaterialParameters,
  type Texture,
} from "three";
import type { HexKey } from "../../shared/HexKey";
import { FOG_AREA } from "./FOG_AREA";
import { FOG_HEXES } from "./FOG_HEXES";
import { FOG_SHADER } from "./FOG_SHADER";
import { PAINTING_RENDER_ORDERS } from "./paintings/PAINTING_RENDER_ORDERS";
import { TILE_TOP } from "./TILE_TOP";
import { useFogMask } from "./useFogMask";

type Props = {
  readonly outermostSea: ReadonlyArray<HexKey>;
  readonly swirls: Texture;
};

const HEIGHT = TILE_TOP + 0.02;
const MATERIAL: ShaderMaterialParameters = {
  vertexShader: FOG_SHADER.vertex,
  fragmentShader: FOG_SHADER.seaEnd,
  depthWrite: false,
  blending: CustomBlending,
  blendSrc: ZeroFactor,
  blendDst: OneMinusSrcAlphaFactor,
};

export function SeaEnd({ outermostSea, swirls }: Props): ReactElement {
  const drawn = useMemo(() => [...FOG_HEXES, ...outermostSea], [outermostSea]);
  const mask = useFogMask(drawn);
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
      position={[0, HEIGHT, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={PAINTING_RENDER_ORDERS.seaEnd}
    >
      <planeGeometry args={[FOG_AREA.width, FOG_AREA.height]} />
      <shaderMaterial args={material} />
    </mesh>
  );
}
