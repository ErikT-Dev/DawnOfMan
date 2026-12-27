import { isRecord } from "../../kit/tools/harness-check/isRecord.ts";
import type { TileBonus } from "../../src/shared/TileBonus.ts";

function placeIn(places: ReadonlyArray<unknown>, place: string): number {
  return places.includes(place) ? places.indexOf(place) : places.length;
}

function inExpectedOrder(at: ReadonlyArray<string>, expected: unknown): ReadonlyArray<string> {
  const expectedPlaces: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return [...at].sort((first, second) => placeIn(expectedPlaces, first) - placeIn(expectedPlaces, second));
}

export function tileBonusesForThen(
  bonuses: ReadonlyArray<TileBonus>,
  expected: unknown,
): ReadonlyArray<unknown> {
  const expectedBonuses: ReadonlyArray<unknown> = Array.isArray(expected) ? expected : [];
  return bonuses.map(({ hexes, connectedTo, gain, at, from }, index) => {
    const expectedBonus = expectedBonuses[index];
    return {
      hexes,
      near: connectedTo ?? "none",
      gain,
      at: inExpectedOrder(at, isRecord(expectedBonus) ? expectedBonus["at"] : undefined),
      from,
    };
  });
}
