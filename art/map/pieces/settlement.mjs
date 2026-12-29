import { dryingRack, fire } from "./camp_parts.mjs";
import { tent } from "./tent.mjs";

const TENTS = [
  { x: 50, y: -52, width: 80, height: 76 },
  { x: -64, y: -42, width: 88, height: 84 },
  { x: 84, y: 10, width: 78, height: 74 },
];

export const settlement = (random, tribe) => [
  ...TENTS.map((place) => ({ y: place.y, draw: (brush) => tent(brush, random, place, tribe) })),
  { y: 4, draw: (brush) => fire(brush, -4, 4) },
  { y: 22, draw: (brush) => dryingRack(brush, random, -100, 22) },
];
