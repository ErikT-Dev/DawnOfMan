import { BISON } from "../animals/BISON.mjs";
import { BULL } from "../animals/BULL.mjs";
import { CURLED_BISON } from "../animals/CURLED_BISON.mjs";
import { HUNTER_POSES } from "../animals/HUNTER_POSES.mjs";
import { LEAPING_DEER } from "../animals/LEAPING_DEER.mjs";
import { MAMMOTH } from "../animals/MAMMOTH.mjs";
import { RHINO } from "../animals/RHINO.mjs";
import { STAG } from "../animals/STAG.mjs";
import { paintAnimal } from "../paint/paint_animal.mjs";
import { paintDots } from "../paint/paint_dots.mjs";
import { paintHunter } from "../paint/paint_hunter.mjs";

const FADED = { pigment: "stain", strength: 0.6, shadePigment: "stain" };

const HERD = [
  {
    animal: BISON,
    ...FADED,
    x: 470,
    y: 330,
    size: 6,
    isMirrored: true,
    look: { bend: -0.5, turn: 0.25 },
  },
  {
    animal: LEAPING_DEER,
    ...FADED,
    x: 1560,
    y: 850,
    size: 4.4,
    isMirrored: true,
    look: { turn: -0.3 },
  },
  {
    animal: BISON,
    pigment: "red",
    x: 880,
    y: 455,
    size: 4.7,
    look: { bend: 0.42, turn: -0.12, swell: 0.22, longer: 1.12, lean: -0.1 },
  },
  {
    animal: LEAPING_DEER,
    pigment: "ochre",
    x: 1330,
    y: 280,
    size: 3.1,
    isMirrored: true,
    look: { bend: 0.35, turn: 0.22, longer: 1.1 },
  },
  {
    animal: CURLED_BISON,
    pigment: "umber",
    x: 560,
    y: 820,
    size: 2.9,
    isMirrored: true,
    look: { turn: -0.2, longer: 1.05 },
  },
  {
    animal: LEAPING_DEER,
    pigment: "red",
    strength: 0.9,
    x: 1010,
    y: 860,
    size: 2.6,
    look: { bend: -0.3, turn: 0.16, longer: 1.15 },
  },
  {
    animal: BULL,
    pigment: "coal",
    strength: 0.8,
    x: 1290,
    y: 660,
    size: 3,
    look: { bend: 0.3, turn: 0.3, swell: 0.2, longer: 1.15, taller: 0.92 },
  },
  {
    animal: RHINO,
    pigment: "ochre",
    x: 560,
    y: 500,
    size: 1.9,
    look: { bend: 0.3, turn: -0.5, swell: 0.25 },
  },
  {
    animal: MAMMOTH,
    pigment: "umber",
    x: 246,
    y: 490,
    size: 3.1,
    isMirrored: true,
    look: { bend: 0.16, taller: 1.12, swell: 0.1, lean: 0.12 },
  },
  {
    animal: STAG,
    pigment: "red",
    x: 1712,
    y: 560,
    size: 4.1,
    look: { bend: -0.25, turn: 0.06, longer: 1.05, taller: 1.12, swell: 0.18 },
  },
  {
    animal: BISON,
    pigment: "red",
    strength: 1,
    x: 1812,
    y: 945,
    size: 1.72,
    look: { turn: -0.08, bend: 0.3, swell: 0.15 },
  },
  { animal: LEAPING_DEER, pigment: "ochre", x: 400, y: 1000, size: 1.6, look: { turn: -0.12 } },
];

const FAR_HERD = [
  {
    animal: LEAPING_DEER,
    pigment: "red",
    x: 270,
    y: 72,
    size: 0.85,
    look: { turn: -0.1, bend: 0.3 },
  },
  { animal: BISON, pigment: "umber", x: 410, y: 70, size: 1, look: { turn: 0.1, bend: 0.4 } },
  {
    animal: LEAPING_DEER,
    pigment: "ochre",
    x: 545,
    y: 70,
    size: 0.85,
    look: { turn: 0.12, bend: -0.3 },
  },
  { animal: CURLED_BISON, pigment: "red", x: 675, y: 74, size: 1, look: { turn: 0.15 } },
  {
    animal: CURLED_BISON,
    pigment: "umber",
    x: 1250,
    y: 72,
    size: 1,
    isMirrored: true,
    look: { turn: -0.15 },
  },
  {
    animal: LEAPING_DEER,
    pigment: "red",
    x: 1390,
    y: 70,
    size: 0.85,
    isMirrored: true,
    look: { turn: 0.05, bend: 0.3 },
  },
  {
    animal: BISON,
    pigment: "ochre",
    x: 1530,
    y: 72,
    size: 1,
    isMirrored: true,
    look: { turn: -0.1, bend: 0.4 },
  },
  {
    animal: LEAPING_DEER,
    pigment: "umber",
    x: 1665,
    y: 72,
    size: 0.85,
    isMirrored: true,
    look: { turn: 0.15, bend: -0.3 },
  },
].map((painted) => ({ ...painted, look: { ...painted.look, swell: 0.1 } }));

const { running, shooting, throwing } = HUNTER_POSES;

const HUNTERS = [
  { pose: throwing, pigment: "red", x: 60, y: 800, size: 2.3 },
  { pose: running, pigment: "coal", x: 160, y: 835, size: 2.2 },
  { pose: shooting, pigment: "red", x: 1130, y: 640, size: 2, isMirrored: true },
  { pose: throwing, pigment: "coal", x: 1190, y: 1000, size: 1.9, isMirrored: true },
  { pose: running, pigment: "coal", x: 800, y: 1000, size: 1.8 },
];

const ROWS_OF_DOTS = [
  { x: 30, y: 262, count: 9, across: 21, down: -1, radius: 5 },
  { x: 1725, y: 285, count: 8, across: 22, down: 1.5, radius: 5 },
];

export const hunt = (layers, random) => {
  [...HERD, ...FAR_HERD].forEach((painted) => paintAnimal(layers, random, painted));
  HUNTERS.forEach(({ pigment, ...hunter }) => paintHunter(layers[pigment], hunter));
  ROWS_OF_DOTS.forEach((row) => paintDots(layers.red, random, row));
};
