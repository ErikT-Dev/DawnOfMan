import { EXTRA_TYPES } from "../shared/EXTRA_TYPES";
import { FORAGE_TYPES } from "../shared/FORAGE_TYPES";
import { LAND_TYPES } from "../shared/LAND_TYPES";
import type { HexMatch } from "./HexMatch";

const SPECIAL_MATCHES: Readonly<Record<string, HexMatch>> = {
  settlement: { kind: "settlement" },
  "your home terrain": { kind: "home_terrain" },
  "waterbody food hexes": { kind: "waterbody_food" },
};

export function readHexMatch(text: string): HexMatch | undefined {
  const lower = text.toLowerCase();
  const special = SPECIAL_MATCHES[lower];
  if (special !== undefined) {
    return special;
  }
  const forage = FORAGE_TYPES.find((name) => name !== "None" && name.toLowerCase() === lower);
  if (forage !== undefined) {
    return { kind: "forage", forage };
  }
  const type = [...EXTRA_TYPES, ...LAND_TYPES].find((name) => name.toLowerCase() === lower);
  return type === undefined ? undefined : { kind: "type", type };
}
