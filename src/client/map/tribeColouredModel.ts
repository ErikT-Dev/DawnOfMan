import { MeshStandardMaterial } from "three";
import type { MapModel } from "./MapModel";
import { TRIBE_MATERIAL } from "./TRIBE_MATERIAL";

export function tribeColouredModel(model: MapModel, colour: string): MapModel {
  return model.map((part) => {
    if (part.material.name !== TRIBE_MATERIAL || !(part.material instanceof MeshStandardMaterial)) {
      return part;
    }
    const recoloured = part.material.clone();
    recoloured.color.set(colour);
    return { geometry: part.geometry, material: recoloured };
  });
}
