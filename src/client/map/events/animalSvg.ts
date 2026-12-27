import type { Plumage } from "./Plumage";
import { ANIMAL_DRAWINGS } from "./ANIMAL_DRAWINGS";
import type { MapAnimal } from "./MapAnimal";

type Colours = Readonly<Record<"wing" | "back" | "breast" | "belly", string>>;

const PIXELS_PER_UNIT = 2;
const PLUMAGE_COLOURS: Readonly<Record<Plumage, Colours>> = {
  robin: { wing: "#5d3e22", back: "#8f683d", breast: "#ea6a33", belly: "#f3e6cc" },
  tit: { wing: "#275f98", back: "#4b97d3", breast: "#f6cf4c", belly: "#fbe899" },
  oriole: { wing: "#7d5d20", back: "#dcab2c", breast: "#fbdc55", belly: "#fff0ab" },
};

export function animalSvg(animal: MapAnimal, plumage: Plumage): string {
  const { box, drawing } = ANIMAL_DRAWINGS[animal];
  const [, , width, height] = box;
  const { wing, back, breast, belly } = PLUMAGE_COLOURS[plumage];
  const coloured = drawing
    .replaceAll("var-wing", wing)
    .replaceAll("var-back", back)
    .replaceAll("var-breast", breast)
    .replaceAll("var-belly", belly);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${String(width * PIXELS_PER_UNIT)}" height="${String(height * PIXELS_PER_UNIT)}" viewBox="${box.join(" ")}">${coloured}</svg>`;
}
