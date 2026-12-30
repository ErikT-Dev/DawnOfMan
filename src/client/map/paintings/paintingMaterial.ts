import {
  CustomBlending,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ShaderMaterial,
  type Texture,
} from "three";
import { unchangedColour } from "../unchangedColour";
import { EXHAUSTED_SHADER } from "./EXHAUSTED_SHADER";
import { PAINTING_SHADER } from "./PAINTING_SHADER";
import type { PaintingLayer } from "./PaintingLayer";

const DIFFERENT_CRACKS = 97;
const STEP_BETWEEN_CRACKS = 7.3;

type Uniforms = ShaderMaterial["uniforms"];

function cracksIn(name: string): Uniforms {
  const letters = Array.from(name, (letter) => letter.charCodeAt(0));
  const total = letters.reduce((sum, letter) => sum + letter, 0);
  const cracksFrom = STEP_BETWEEN_CRACKS * (total % DIFFERENT_CRACKS);
  return {
    crack: { value: unchangedColour("--colour-land-crack") },
    cracksFrom: { value: cracksFrom },
  };
}

export function paintingMaterial(
  picture: Texture,
  layer: PaintingLayer,
  exhausted: string | null = null,
): ShaderMaterial {
  const shader = exhausted === null ? PAINTING_SHADER : EXHAUSTED_SHADER;
  const cracks = exhausted === null ? {} : cracksIn(exhausted);
  return new ShaderMaterial({
    vertexShader: shader.vertex,
    fragmentShader: shader.fragment,
    uniforms: { painting: { value: picture }, ...cracks },
    blending: CustomBlending,
    blendSrc: OneFactor,
    blendDst: OneMinusSrcAlphaFactor,
    depthTest: layer === "land" || layer === "coast",
    depthWrite: false,
    transparent: layer === "board",
  });
}
