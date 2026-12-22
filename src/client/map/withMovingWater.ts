import { MeshStandardMaterial } from "three";
import type { MapModel } from "./MapModel";
import type { MapModels } from "./MapModels";
import { MovingWaterMaterial } from "./MovingWaterMaterial";
import type { WaterPlace } from "./WaterPlace";

function waterPlaceOf(name: string): WaterPlace | null {
  if (name.startsWith("sea-")) {
    return "sea";
  }
  return name.startsWith("coast-") ? "coast" : null;
}

function movingModel(model: MapModel, place: WaterPlace): MapModel {
  return model.map((part) =>
    part.material instanceof MeshStandardMaterial
      ? { geometry: part.geometry, material: new MovingWaterMaterial(part.material, place) }
      : part,
  );
}

export function withMovingWater(models: MapModels): MapModels {
  return Object.fromEntries(
    Object.entries(models).map(([name, model]) => {
      const place = waterPlaceOf(name);
      return [name, model === undefined || place === null ? model : movingModel(model, place)];
    }),
  );
}
