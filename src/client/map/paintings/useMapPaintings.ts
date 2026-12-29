import { useEffect, useState } from "react";
import { ImageLoader } from "three";
import type { MapModelPart } from "../MapModelPart";
import { exhaustedPaintingNameOf } from "./exhaustedPaintingNameOf";
import { MAP_PAINTINGS } from "./MAP_PAINTINGS";
import type { MapPaintings } from "./MapPaintings";
import type { NamedPainting } from "./NamedPainting";
import { paintingFileOf } from "./paintingFileOf";
import { paintingGeometry } from "./paintingGeometry";
import { paintingMaterial } from "./paintingMaterial";
import type { PaintingLayer } from "./PaintingLayer";
import { PaintingTexture } from "./PaintingTexture";

const LAYERS_OF_THE_LAND: ReadonlyArray<PaintingLayer> = ["land", "coast"];

async function loadPainting(
  loader: ImageLoader,
  { name, frame, outline, layer }: NamedPainting,
): Promise<ReadonlyArray<readonly [string, MapModelPart]>> {
  const file = paintingFileOf(name);
  try {
    const picture = new PaintingTexture(await loader.loadAsync(file));
    const geometry = paintingGeometry(frame, outline);
    const painting = [name, { geometry, material: paintingMaterial(picture, layer) }] as const;
    return LAYERS_OF_THE_LAND.includes(layer)
      ? [
          painting,
          [
            exhaustedPaintingNameOf(name),
            { geometry, material: paintingMaterial(picture, layer, name) },
          ],
        ]
      : [painting];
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
