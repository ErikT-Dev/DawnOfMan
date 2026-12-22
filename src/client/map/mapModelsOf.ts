import { Mesh, type Object3D } from "three";
import type { MapModel } from "./MapModel";
import type { MapModelPart } from "./MapModelPart";
import type { MapModels } from "./MapModels";

function meshesOf(node: Object3D): ReadonlyArray<Mesh> {
  if (node instanceof Mesh) {
    return [node];
  }
  return node.children.filter((child): child is Mesh => child instanceof Mesh);
}

function partOf(mesh: Mesh): ReadonlyArray<MapModelPart> {
  const { geometry, material } = mesh;
  return Array.isArray(material) ? [] : [{ geometry, material }];
}

function modelOf(node: Object3D): MapModel {
  return meshesOf(node).flatMap(partOf);
}

export function mapModelsOf(scenes: ReadonlyArray<Object3D>): MapModels {
  return Object.fromEntries(
    scenes.flatMap((scene) => scene.children.map((node) => [node.name, modelOf(node)] as const)),
  );
}
