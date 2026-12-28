import { dryingRack, fire } from "./camp_parts.mjs";
import { tent } from "./tent.mjs";

export const settlement = (brush, random, tribe) => {
  tent(brush, random, { x: 50, y: -52, width: 80, height: 76 }, tribe);
  tent(brush, random, { x: -64, y: -42, width: 88, height: 84 }, tribe);
  fire(brush, -4, 4);
  tent(brush, random, { x: 84, y: 10, width: 78, height: 74 }, tribe);
  dryingRack(brush, random, -100, 22);
};
