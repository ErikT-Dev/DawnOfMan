import { useEffect, useState } from "react";
import { ImageLoader } from "three";
import type { MapModelPart } from "../MapModelPart";
import { MAP_PAINTINGS } from "./MAP_PAINTINGS";
import type { MapPaintings } from "./MapPaintings";
import type { NamedPainting } from "./NamedPainting";
import { paintingFileOf } from "./paintingFileOf";
import { paintingGeometry } from "./paintingGeometry";
import { paintingMaterial } from "./paintingMaterial";
import { PaintingTexture } from "./PaintingTexture";

async function loadPainting(
  loader: ImageLoader,
  { name, frame, outline, layer }: NamedPainting,
): Promise<ReadonlyArray<readonly [string, MapModelPart]>> {
  const file = paintingFileOf(name);
  try {
    const picture = new PaintingTexture(await loader.loadAsync(file));
    return [
      [
        name,
        { geometry: paintingGeometry(frame, outline), material: paintingMaterial(picture, layer) },
      ],
    ];
  } catch {
    console.error(`The map painting ${file} did not load.`);
    return [];
  }
}

export function useMapPaintings(): MapPaintings | null {
  const [paintings, setPaintings] = useState<MapPaintings | null>(null);
  useEffect(() => {
    const loader = new ImageLoader();
    let isCurrent = true;
    void Promise.all(MAP_PAINTINGS.map(async (painting) => loadPainting(loader, painting))).then(
      (loaded) => {
        if (isCurrent) {
          setPaintings(Object.fromEntries(loaded.flat()));
        }
      },
    );
    return () => {
      isCurrent = false;
    };
  }, []);
  return paintings;
}
