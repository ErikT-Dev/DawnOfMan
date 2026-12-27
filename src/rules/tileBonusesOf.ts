import type { TileBonus } from "../shared/TileBonus";
import { forageBonusLinesOf } from "./forageBonusLinesOf";
import { hexForagedBy } from "./hexForagedBy";
import { hexMatches } from "./hexMatches";
import { hexMatchText } from "./hexMatchText";
import { isHexConnectedTo } from "./isHexConnectedTo";
import type { MapHex } from "./MapHex";
import type { NamedTechEffect } from "./NamedTechEffect";
import type { Tribe } from "./Tribe";

export function tileBonusesOf(
  tribe: Tribe,
  named: ReadonlyArray<NamedTechEffect>,
  discoveredHexes: ReadonlyArray<MapHex>,
  hexes: ReadonlyArray<MapHex>,
): ReadonlyArray<TileBonus> {
  return forageBonusLinesOf(named).map((line) => ({
    hexes: hexMatchText(line.hexes),
    connectedTo: line.connectedTo === null ? null : hexMatchText(line.connectedTo),
    gain: line.gain,
    from: line.from,
    at: discoveredHexes
      .filter((hex) => {
        const foraged = hexForagedBy(tribe, hex);
        return (
          hexMatches(tribe, foraged, line.hexes) &&
          isHexConnectedTo(tribe, foraged, hexes, line.connectedTo)
        );
      })
      .map(({ at }) => at),
  }));
}
