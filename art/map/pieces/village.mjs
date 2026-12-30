import { fire } from "./camp_parts.mjs";
import { flag } from "./flag.mjs";
import { hut } from "./hut.mjs";
import { stake, totem } from "./village_parts.mjs";

const STAKES = 25;
const HUTS = [
  { x: 2, y: -48, width: 88 },
  { x: -76, y: -26, width: 84 },
  { x: 78, y: -28, width: 84 },
  { x: -100, y: 40, width: 80 },
  { x: 104, y: 34, width: 78 },
];

const palisade = (random) =>
  Array.from({ length: STAKES }, (_, index) => {
    const angle = Math.PI * (0.93 + (1.14 * index) / (STAKES - 1));
    const place = {
      x: Math.cos(angle) * 134,
      y: 8 + Math.sin(angle) * 92,
      height: random.between(38, 46),
    };
    return { y: place.y, draw: (brush) => stake(brush, random, place) };
  });

export const village = (random, tribe) => [
  ...palisade(random),
  ...HUTS.map((place) => ({ y: place.y, draw: (brush) => hut(brush, random, place, tribe) })),
  { y: -10, draw: (brush) => flag(brush, random, { x: 40, y: -4, height: 92 }, tribe) },
  { y: 2, draw: (brush) => totem(brush, { x: -34, y: 12 }, tribe) },
  { y: 10, draw: (brush) => fire(brush, 14, 8) },
];
