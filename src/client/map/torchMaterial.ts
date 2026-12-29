import {
  CustomBlending,
  OneFactor,
  OneMinusSrcAlphaFactor,
  Vector2,
  type ShaderMaterialParameters,
} from "three";
import type { TorchLook } from "./TorchLook";
import { TORCH_SHADER } from "./TORCH_SHADER";
import { unchangedColour } from "./unchangedColour";

type TorchPlace = {
  readonly centre: readonly [number, number];
  readonly inset: number;
};

export function torchMaterial(look: TorchLook, place: TorchPlace): [ShaderMaterialParameters] {
  return [
    {
      vertexShader: TORCH_SHADER.vertex,
      fragmentShader: TORCH_SHADER.fragment,
      uniforms: {
        centre: { value: new Vector2(...place.centre) },
        line: { value: unchangedColour(look.lineToken) },
        light: { value: unchangedColour(look.lightToken) },
        inset: { value: place.inset },
        lineWidth: { value: look.lineWidth },
        reach: { value: look.reach },
        strength: { value: look.strength },
        fill: { value: look.fill },
      },
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlphaFactor,
      depthTest: false,
      depthWrite: false,
    },
  ];
}
