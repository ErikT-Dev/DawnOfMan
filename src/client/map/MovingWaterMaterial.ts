import { MeshStandardMaterial, type WebGLProgramParametersWithUniforms } from "three";
import { MOVING_WATER_SHADER } from "./MOVING_WATER_SHADER";
import { WATER_TIME } from "./WATER_TIME";
import type { WaterPlace } from "./WaterPlace";

const LIFT: Readonly<Record<WaterPlace, number>> = { sea: -0.004, coast: 0.004 };
const RIM_FADE: Readonly<Record<WaterPlace, number>> = { sea: 1, coast: 0 };

export class MovingWaterMaterial extends MeshStandardMaterial {
  readonly place: WaterPlace;

  constructor(source: MeshStandardMaterial, place: WaterPlace) {
    super();
    this.copy(source);
    this.place = place;
  }

  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms): void {
    shader.uniforms["waterTime"] = WATER_TIME;
    shader.uniforms["waterLift"] = { value: LIFT[this.place] };
    shader.uniforms["waterRimFade"] = { value: RIM_FADE[this.place] };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${MOVING_WATER_SHADER.declarations}`)
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>\n${MOVING_WATER_SHADER.displacement}`,
      );
  }

  override customProgramCacheKey(): string {
    return `moving-water-${this.place}`;
  }
}
