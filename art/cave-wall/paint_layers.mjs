import { sequenceFrom } from "../map/paint/random.mjs";
import { createLayers } from "./paint/layers.mjs";
import { SCENES } from "./scenes/SCENES.mjs";

const SEED = 11;

export const paintLayers = (scene) => {
  const layers = createLayers();
  SCENES[scene](layers, sequenceFrom(SEED));
  return Object.entries(layers).map(([name, { canvas }]) => [name, canvas.toDataURL("image/png")]);
};
