import { boulder } from "../lands/rocks.mjs";
import { fire } from "./camp_parts.mjs";
import { flag } from "./flag.mjs";
import { hall } from "./hall.mjs";
import { hut } from "./hut.mjs";
import { menhir } from "./menhir.mjs";

const STONES = 23;
const LOWER_STONE = [128, 116, 100];
const UPPER_STONE = [142, 130, 112];
const HUTS = [
  { x: -96, y: 6, width: 68 },
  { x: 97, y: 2, width: 68 },
  { x: -104, y: 56, width: 72 },
  { x: 108, y: 56, width: 68 },
];

const stoneWall = (random) =>
  Array.from({ length: STONES }, (_, index) => {
    const angle = Math.PI * (0.9 + (1.2 * index) / (STONES - 1));
    const x = Math.cos(angle) * 134;
    const y = 6 + Math.sin(angle) * 94;
    const draw = (brush) => {
      boulder(brush, random, { x, y, width: 31, rgb: LOWER_STONE });
      boulder(brush, random, { x: x + 2, y: y - 13, width: 24, rgb: UPPER_STONE });
    };
    return { y, draw };
  });

const onBothSides = (aside, y, draw) =>
  [-aside, aside].map((x) => ({ y, draw: (brush) => draw(brush, x) }));

export const city = (random, tribe) => [
  ...stoneWall(random),
  ...onBothSides(66, -80, (brush, x) => flag(brush, random, { x, y: -62, height: 78 }, tribe)),
  {
    y: -26,
    draw: (brush) => hall(brush, random, { x: 0, y: -24, width: 148, height: 56 }, tribe),
  },
  ...onBothSides(30, -8, (brush, x) => menhir(brush, { x, y: -6, height: 46 }, tribe)),
  ...HUTS.map((place) => ({ y: place.y, draw: (brush) => hut(brush, random, place, tribe) })),
  { y: 12, draw: (brush) => fire(brush, 0, 12) },
];
