import { forest } from "./forest.mjs";
import { highlands } from "./highlands.mjs";
import { jungle } from "./jungle.mjs";
import { meadows } from "./meadows.mjs";
import { mountainBelt } from "./mountain_belt.mjs";
import { sea } from "./sea.mjs";
import { shrublands } from "./shrublands.mjs";
import { taiga } from "./taiga.mjs";
import { tundra } from "./tundra.mjs";
import { wetlands } from "./wetlands.mjs";

export const LANDS = {
  forest,
  highlands,
  wetlands,
  jungle,
  meadows,
  "mountain-belt": mountainBelt,
  sea,
  shrublands,
  taiga,
  tundra,
};
