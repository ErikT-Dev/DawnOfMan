import { Mesh, MeshBasicMaterial, PlaneGeometry, type WebGLRenderer } from "three";

export class DepthClearingMesh extends Mesh<PlaneGeometry, MeshBasicMaterial> {
  constructor(renderOrder: number) {
    super(
      new PlaneGeometry(0.001, 0.001),
      new MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }),
    );
    this.frustumCulled = false;
    this.renderOrder = renderOrder;
  }

  override onBeforeRender(renderer: WebGLRenderer): void {
    renderer.clearDepth();
  }

  disposeGeometryAndMaterial(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
