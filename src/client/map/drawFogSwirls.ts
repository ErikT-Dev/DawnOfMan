import {
  DoubleSide,
  Mesh,
  NoBlending,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  type WebGLRenderer,
  type WebGLRenderTarget,
} from "three";
import { FOG_AREA } from "./FOG_AREA";
import { FOG_SHADER } from "./FOG_SHADER";

export function drawFogSwirls(renderer: WebGLRenderer, target: WebGLRenderTarget): void {
  const { width, height } = FOG_AREA;
  const camera = new OrthographicCamera(-width / 2, width / 2, -height / 2, height / 2, -1, 1);
  const geometry = new PlaneGeometry(width, height);
  const material = new ShaderMaterial({
    vertexShader: FOG_SHADER.vertex,
    fragmentShader: FOG_SHADER.swirls,
    uniforms: { area: { value: new Vector2(width, height) } },
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
    side: DoubleSide,
  });
  const scene = new Scene().add(new Mesh(geometry, material));
  const shownTarget = renderer.getRenderTarget();
  renderer.setRenderTarget(target);
  renderer.render(scene, camera);
  renderer.setRenderTarget(shownTarget);
  geometry.dispose();
  material.dispose();
}
