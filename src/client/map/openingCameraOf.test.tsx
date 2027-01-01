import { describe, expect, it } from "vitest";
import { sampleView } from "../../hosts/testing/sampleView";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleTribe } from "../../shared/testing/sampleTribe";
import { hexCentre } from "../hexCentre";
import type { MapCamera } from "./MapCamera";
import { FOG_HEXES } from "./FOG_HEXES";
import { keepMapInView } from "./limit/keepMapInView";
import { fittedScaleOf } from "./fittedScaleOf";
import { openingCameraOf } from "./openingCameraOf";
import { openingHexesOf } from "./openingHexesOf";
import type { ScreenSize } from "./ScreenSize";
import { WHOLE_FOG_CAMERA } from "./WHOLE_FOG_CAMERA";
import { WHOLE_FOG_MARGIN } from "./WHOLE_FOG_MARGIN";

const TILT = Math.atan2(600, 1000);
const ROOMS: ReadonlyArray<ScreenSize> = [
  { width: 700, height: 500 },
  { width: 400, height: 500 },
  { width: 1700, height: 1100 },
  { width: 2000, height: 600 },
];

function distanceFromMiddle(at: HexKey): number {
  const [q = 0, r = 0] = at.split(",").map(Number);
  return Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
}

function distanceBetween(one: HexKey, other: HexKey): number {
  const [q = 0, r = 0] = one.split(",").map(Number);
  const [otherQ = 0, otherR = 0] = other.split(",").map(Number);
  return distanceFromMiddle(`${q - otherQ},${r - otherR}`);
}

function everyPairOfStartHexes(): ReadonlyArray<readonly [HexKey, HexKey]> {
  const near = FOG_HEXES.filter((at) => distanceFromMiddle(at) === 4);
  const far = FOG_HEXES.filter((at) => distanceFromMiddle(at) === 5);
  return near.flatMap((one) =>
    far.filter((other) => distanceBetween(one, other) === 7).map((other) => [one, other] as const),
  );
}

function placeOnScreen(at: HexKey, camera: MapCamera, room: ScreenSize): readonly [number, number] {
  const scale = fittedScaleOf(FOG_HEXES, WHOLE_FOG_MARGIN, TILT, room) * camera.zoom;
  const [x, z] = hexCentre(at);
  return [x * scale + camera.panX, z * scale * Math.cos(TILT) + camera.panY];
}

describe("the view a match opens with", () => {
  it("has the same zoom for every two start hexes, with both on the screen", () => {
    const pairs = everyPairOfStartHexes();
    expect(pairs.length).toBeGreaterThan(0);
    for (const room of ROOMS) {
      for (const pair of pairs) {
        const camera = openingCameraOf(pair, TILT, room);
        expect(camera.zoom).toBe(1.8);
        const places = pair.map((at) => placeOnScreen(at, camera, room));
        expect(places.reduce((sum, [x]) => sum + x, 0)).toBeCloseTo(0);
        expect(places.reduce((sum, [, y]) => sum + y, 0)).toBeCloseTo(0);
        for (const [x, y] of places) {
          expect(Math.abs(x)).toBeLessThan(room.width / 2);
          expect(Math.abs(y)).toBeLessThan(room.height / 2);
        }
      }
    }
  });

  it("still shows every two start hexes when the limit of the map moves it", () => {
    for (const room of ROOMS) {
      for (const pair of everyPairOfStartHexes()) {
        const camera = keepMapInView(openingCameraOf(pair, TILT, room), room);
        for (const [x, y] of pair.map((at) => placeOnScreen(at, camera, room))) {
          expect(Math.abs(x)).toBeLessThan(room.width / 2);
          expect(Math.abs(y)).toBeLessThan(room.height / 2);
        }
      }
    }
  });

  it("zooms out as far as needed for pieces that lie further apart", () => {
    const camera = openingCameraOf(["-6,0", "6,0"], TILT, { width: 700, height: 500 });
    expect(camera.zoom).toBeGreaterThan(1);
    expect(camera.zoom).toBeLessThan(1.8);
  });

  it("shows the whole fog to a player without pieces", () => {
    expect(openingCameraOf([], TILT, { width: 700, height: 500 })).toEqual(WHOLE_FOG_CAMERA);
  });

  it("looks at the player's own pieces and the discovered hexes next to them", () => {
    const view: PlayerView = sampleView(1);
    const [forest, meadows] = view.hexes;
    if (forest === undefined || meadows === undefined) {
      throw new Error("the sample view has fewer than two hexes");
    }
    const hexes: PlayerView["hexes"] = [
      forest,
      meadows,
      { kind: "face_down", at: "0,1" },
      { ...meadows, at: "3,0" },
    ];
    const tribes = [sampleTribe(1, ["0,0"]), sampleTribe(2, ["3,0"])];
    expect(openingHexesOf({ ...view, hexes, tribes })).toEqual(["0,0", "1,0"]);
  });
});
