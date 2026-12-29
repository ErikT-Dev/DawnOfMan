import {
  CustomBlending,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ShaderMaterial,
  type Texture,
} from "three";
import { PAINTING_SHADER } from "./PAINTING_SHADER";
import type { PaintingLayer } from "./PaintingLayer";

export function paintingMaterial(picture: Texture, layer: PaintingLayer): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: PAINTING_SHADER.vertex,
    fragmentShader: PAINTING_SHADER.fragment,
    uniforms: { painting: { value: picture } },
    blending: CustomBlending,
    blendSrc: OneFactor,
    blendDst: OneMinusSrcAlphaFactor,
    depthTest: layer === "land" || layer === "coast",
    depthWrite: false,
    transparent: layer === "board",
  });
}
