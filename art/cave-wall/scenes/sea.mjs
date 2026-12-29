import { SEA_ANIMALS } from "../animals/SEA_ANIMALS.mjs";
import { paintAnimal } from "../paint/paint_animal.mjs";
import { paintWaves } from "../paint/paint_waves.mjs";

const { fish, octopus, ray, serpent, turtle, whale } = SEA_ANIMALS;

const WAVES = 60;
const PAINTED = [
  {
    animal: whale,
    pigment: "umber",
    x: 455,
    y: 215,
    size: 2.3,
    look: { bend: 0.3, turn: -0.1, swell: 0.1, taller: 0.9 },
  },
  {
    animal: octopus,
    pigment: "red",
    x: 180,
    y: 850,
    size: 2,
    look: { turn: -0.1, taller: 0.95 },
  },
  {
    animal: fish,
    pigment: "ochre",
    x: 455,
    y: 855,
    size: 1.8,
    isMirrored: true,
    look: { bend: 0.15, turn: 0.08, taller: 0.85 },
  },
  {
    animal: serpent,
    pigment: "red",
    x: 1340,
    y: 195,
    size: 1.85,
    look: { turn: -0.05, longer: 1.05 },
  },
  {
    animal: ray,
    pigment: "umber",
    x: 1345,
    y: 815,
    size: 1.75,
    look: { turn: 0.35, taller: 0.95 },
  },
  {
    animal: turtle,
    pigment: "ochre",
    x: 1425,
    y: 590,
    size: 0.9,
    isMirrored: true,
    look: { turn: 0.5 },
  },
];

export const sea = (layers, random) => {
  paintWaves(layers.stain, random, WAVES);
  PAINTED.forEach((painted) => paintAnimal(layers, random, painted));
};
