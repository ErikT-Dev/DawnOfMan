import { describe, expect, it } from "vitest";
import type { HexKey } from "../../../shared/HexKey";
import { FOG_HEXES } from "../FOG_HEXES";
import { readHexKey } from "../../readHexKey";
import { ANIMAL_VERSIONS } from "./ANIMAL_VERSIONS";
import type { EventVersions } from "./EventVersions";
import { eventVersionAt } from "./eventVersionAt";

const NUMBERED: EventVersions<number> = [0, 1, 2, 3, 4, 5];
const STEPS_TO_NEIGHBOURS = [
  [1, 0],
  [0, 1],
  [1, -1],
] as const;

function neighbourPairs(): ReadonlyArray<readonly [HexKey, HexKey]> {
  return FOG_HEXES.flatMap((at) => {
    const [q, r] = readHexKey(at);
    return STEPS_TO_NEIGHBOURS.map(([across, down]): readonly [HexKey, HexKey] => [
      at,
      `${q + across},${r + down}`,
    ]);
  });
}

describe("eventVersionAt", () => {
  it("uses all 6 versions on the map", () => {
    const used = new Set(FOG_HEXES.map((at) => eventVersionAt(at, NUMBERED)));
    expect([...used].toSorted((one, other) => one - other)).toEqual([...NUMBERED]);
  });

  it("gives tiles next to each other different versions", () => {
    const alike = neighbourPairs().filter(
      ([one, other]) => eventVersionAt(one, NUMBERED) === eventVersionAt(other, NUMBERED),
    );
    expect(alike).toEqual([]);
  });

  it("never puts the same small animal on tiles next to each other", () => {
    function kindAt(at: HexKey): string | undefined {
      return eventVersionAt(at, ANIMAL_VERSIONS).small.animal.split("-")[0];
    }
    const alike = neighbourPairs().filter(([one, other]) => kindAt(one) === kindAt(other));
    expect(alike).toEqual([]);
  });
});
