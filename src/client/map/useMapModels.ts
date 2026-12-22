import { useEffect, useState } from "react";
import { type GLTF, GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { MapModels } from "./MapModels";
import { mapModelsOf } from "./mapModelsOf";
import { MODEL_FILES } from "./MODEL_FILES";
import { withMovingWater } from "./withMovingWater";

async function loadModelFile(loader: GLTFLoader, file: string): Promise<GLTF> {
  try {
    return await loader.loadAsync(file);
  } catch (error: unknown) {
    console.error(`The map model ${file} did not load.`);
    throw error;
  }
}

export function useMapModels(): MapModels | null {
  const [models, setModels] = useState<MapModels | null>(null);
  useEffect(() => {
    const loader = new GLTFLoader();
    let isCurrent = true;
    void Promise.all(MODEL_FILES.map(async (file) => loadModelFile(loader, file))).then(
      (loaded) => {
        if (isCurrent) {
          setModels(withMovingWater(mapModelsOf(loaded.map((gltf) => gltf.scene))));
        }
      },
      () => undefined,
    );
    return () => {
      isCurrent = false;
    };
  }, []);
  return models;
}
