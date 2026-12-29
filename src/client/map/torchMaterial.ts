import {
  Color,
  CustomBlending,
  LinearSRGBColorSpace,
  OneFactor,
  OneMinusSrcAlphaFactor,
  Vector2,
  type ShaderMaterialParameters,
} from "three";
import { readDesignToken } from "../readDesignToken";
import type { TorchLook } from "./TorchLook";
import { TORCH_SHADER } from "./TORCH_SHADER";

type TorchPlace = {
  readonly centre: readonly [number, number];
  readonly inset: number;
};

function unchangedColour(token: string): Color {
  return new Color().setStyle(readDesignToken(token), LinearSRGBColorSpace);
}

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
