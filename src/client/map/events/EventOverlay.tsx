import { useMemo, type ReactElement } from "react";
import { DoubleSide, type IUniform, type ShaderMaterialParameters } from "three";
import { OVERLAY_BLENDING } from "../OVERLAY_BLENDING";
import { EVENT_SHADERS } from "./EVENT_SHADERS";

type Props = {
  readonly shader: Exclude<keyof typeof EVENT_SHADERS, "vertex">;
  readonly uniforms: Readonly<Record<string, IUniform>>;
  readonly height: number;
  readonly turn: number;
  readonly renderOrder: number;
};

const HEX_ACROSS = 2;

export function EventOverlay(props: Props): ReactElement {
  const { shader, uniforms, height, turn, renderOrder } = props;
  const material = useMemo<[ShaderMaterialParameters]>(
    () => [
      {
        ...OVERLAY_BLENDING,
        vertexShader: EVENT_SHADERS.vertex,
        fragmentShader: EVENT_SHADERS[shader],
        uniforms,
        depthTest: false,
        side: DoubleSide,
      },
    ],
    [shader, uniforms],
  );
  return (
    <mesh position={[0, height, 0]} rotation={[turn, 0, 0]} renderOrder={renderOrder}>
      <planeGeometry args={[HEX_ACROSS, HEX_ACROSS]} />
      <shaderMaterial args={material} />
    </mesh>
  );
}
