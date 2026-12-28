import type { MapModels } from "./MapModels";
import type { MapPaintings } from "./paintings/MapPaintings";

export type MapArt = {
  readonly models: MapModels | null;
  readonly paintings: MapPaintings | null;
};
