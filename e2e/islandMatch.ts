import { hexCentre } from "../src/client/hexCentre";
import type { GameState } from "../src/rules/GameState";
import type { MapHex } from "../src/rules/MapHex";
import type { Tribe } from "../src/rules/Tribe";
import { withPiecesNumbered } from "../src/rules/withPiecesNumbered";
import type { HexKey } from "../src/shared/HexKey";
import type { TribeView } from "../src/shared/TribeView";
import type { UnitKind } from "../src/shared/UnitKind";
import type { UnitView } from "../src/shared/UnitView";

type HexTest = (hex: MapHex) => boolean;

function byDistanceFromTheMiddle(hexes: ReadonlyArray<MapHex>): ReadonlyArray<MapHex> {
  const centres = hexes.map(({ at }) => hexCentre(at));
  const middleX = centres.reduce((total, [x]) => total + x, 0) / centres.length;
  const middleY = centres.reduce((total, [, y]) => total + y, 0) / centres.length;
  function distanceOf(at: HexKey): number {
    const [x, y] = hexCentre(at);
    return Math.hypot(x - middleX, y - middleY);
  }
  return [...hexes].sort((one, other) => distanceOf(one.at) - distanceOf(other.at));
}

function hexPicker(hexes: ReadonlyArray<MapHex>): (test: HexTest) => HexKey {
  const candidates = byDistanceFromTheMiddle(hexes);
  const taken: HexKey[] = [];
  return (test) => {
    const hex = candidates.find((candidate) => test(candidate) && !taken.includes(candidate.at));
    if (hex === undefined) {
      throw new Error("the island has no hex left for a piece");
    }
    taken.push(hex.at);
    return hex.at;
  };
}

function isLand(land: MapHex["land"]): HexTest {
  return (hex) => hex.land === land;
}

function isExtra(extra: MapHex["extra"]): HexTest {
  return (hex) => hex.extra === extra;
}

function unit(kind: UnitKind, at: HexKey, isTapped = false): UnitView {
  return { kind, at, movesUsed: 0, isTapped, isNew: false };
}

function withPieces(
  tribe: Tribe,
  { units, settlements, domesticated }: Pick<TribeView, "units" | "settlements" | "domesticated">,
): Tribe {
  return { ...tribe, ...withPiecesNumbered(units, settlements), domesticated };
}

export function islandMatch(state: GameState): GameState {
  const hexes = state.hexes.map((hex) => ({ ...hex, isFaceUp: true }));
  const pick = hexPicker(hexes);
  const camp = pick(isLand("Forest"));
  const village = pick(isExtra("Grains"));
  const herds = pick(isExtra("Herds"));
  const city = pick(isLand("Taiga"));
  const otherVillage = pick(isLand("Jungle"));
  const otherField = pick(isExtra("Grains"));
  const leader = pick(isLand("Meadows"));
  const [first, second, ...others] = state.tribes;
  if (first === undefined || second === undefined) {
    throw new Error("the match has fewer than two tribes");
  }
  const firstTribe = withPieces(first, {
    units: [
      unit("Human", camp),
      unit("Leader", leader),
      unit("Human", herds),
      unit("Warrior", village, true),
    ],
    settlements: [
      { level: "settlement", at: camp },
      { level: "village", at: village },
      { level: "city", at: city },
    ],
    domesticated: [
      { kind: "animals", at: herds },
      { kind: "grains", at: village },
    ],
  });
  const secondTribe = withPieces(second, {
    units: [unit("Warrior", otherVillage), unit("Human", otherField, true)],
    settlements: [{ level: "village", at: otherVillage }],
    domesticated: [
      { kind: "animals", at: herds },
      { kind: "grains", at: otherField },
    ],
  });
  return { ...state, hexes, tribes: [firstTribe, secondTribe, ...others] };
}
