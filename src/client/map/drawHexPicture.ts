import { type Camera, type Scene, Vector4, type WebGLRenderer } from "three";

export function drawHexPicture(
  renderer: WebGLRenderer,
  picture: HTMLCanvasElement,
  scene: Scene,
  camera: Camera,
): void {
  const shown = picture.getBoundingClientRect();
  const pixelRatio = renderer.getPixelRatio();
  const source = renderer.domElement;
  const width = Math.min(source.width, Math.round(shown.width * pixelRatio));
  const height = Math.min(source.height, Math.round(shown.height * pixelRatio));
  const context = picture.getContext("2d");
  if (context === null || width === 0 || height === 0) {
    return;
  }
  const mapViewport = renderer.getViewport(new Vector4());
  renderer.setViewport(0, 0, width / pixelRatio, height / pixelRatio);
  renderer.render(scene, camera);
  picture.setAttribute("width", String(width));
  picture.setAttribute("height", String(height));
  context.drawImage(source, 0, source.height - height, width, height, 0, 0, width, height);
  renderer.setViewport(mapViewport);
}
