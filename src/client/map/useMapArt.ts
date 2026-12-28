import type { MapArt } from "./MapArt";
import { useMapPaintings } from "./paintings/useMapPaintings";
import { useMapModels } from "./useMapModels";

export function useMapArt(): MapArt {
  return { models: useMapModels(), paintings: useMapPaintings() };
}
