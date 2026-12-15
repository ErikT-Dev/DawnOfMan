import type { HexMatch } from "./HexMatch";
import type { MapHex } from "./MapHex";
import type { Tribe } from "./Tribe";

export function hexMatches(tribe: Pick<Tribe, "homeTerrain">, hex: MapHex, match: HexMatch): boolean {
  switch (match.kind) {
    case "forage":
      return hex.forage === match.forage;
    case "type":
      return hex.extra === match.type || hex.land === match.type;
    case "waterbody_food":
      return hex.extra === "Waterbody" && hex.forage === "Food";
    case "settlement":
      return false;
    case "home_terrain":
      return hex.land === tribe.homeTerrain;
  }
}
