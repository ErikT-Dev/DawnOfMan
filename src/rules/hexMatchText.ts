import type { HexMatch } from "./HexMatch";

export function hexMatchText(match: HexMatch): string {
  switch (match.kind) {
    case "forage":
      return match.forage;
    case "type":
      return match.type;
    case "waterbody_food":
      return "Waterbody food hexes";
    case "settlement":
      return "Settlement";
    case "home_terrain":
      return "Your home terrain";
  }
}
