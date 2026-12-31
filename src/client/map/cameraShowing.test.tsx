import { describe, expect, it } from "vitest";
import type { HexKey } from "../../shared/HexKey";
import { CAMERA_TILT } from "./CAMERA_TILT";
import { cameraShowing } from "./cameraShowing";
import { FOG_HEXES } from "./FOG_HEXES";
import { keepMapInView } from "./limit/keepMapInView";
import type { MapCamera } from "./MapCamera";
import type { MapRoom } from "./MapRoom";
import { scenePlaceOf } from "./scenePlaceOf";
import type { ScreenOffset } from "./ScreenOffset";
import { TILE_HALF_SIZE } from "./TILE_HALF_SIZE";
import { tilePlaceOf } from "./tilePlaceOf";

const ROOMS: ReadonlyArray<MapRoom> = [
  { width: 560, height: 480, offset: { x: -20, y: -30 } },
  { width: 1100, height: 800, offset: { x: 15, y: -40 } },
  { width: 1700, height: 1150, offset: { x: 0, y: 0 } },
];
const ZOOMS = [1.05, 1.25, 1.5625, 1.8, 2.44, 4];
const STARTS = [-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => ({ x: x * 9000, y: y * 9000 })));
const CASES = ROOMS.flatMap((room) => ZOOMS.map((zoom) => ({ room, zoom, width: room.width })));

type Target = { readonly place: ScreenOffset; readonly reach: ScreenOffset };

function targetOf(at: HexKey, camera: MapCamera, room: MapRoom): Target {
  const scene = scenePlaceOf(FOG_HEXES, CAMERA_TILT, camera, room);
  const { x, y, hexRadius } = tilePlaceOf(scene, CAMERA_TILT, at);
  return {
    place: { x: x - room.offset.x, y: y - room.offset.y },
    reach: {
      x: room.width / 2 - hexRadius * TILE_HALF_SIZE.x,
      y: room.height / 2 - hexRadius * TILE_HALF_SIZE.y,
    },
  };
}

function isWhole(at: HexKey, camera: MapCamera, room: MapRoom): boolean {
  const { place, reach } = targetOf(at, camera, room);
  return Math.abs(place.x) < reach.x + 1 && Math.abs(place.y) < reach.y + 1;
}

describe("the camera that shows a tile", () => {
  it.each(CASES)(
    "shows every tile whole and stays in the limit at zoom $zoom in a room $width wide",
    ({ room, zoom }) => {
      function limited(camera: MapCamera): MapCamera {
        return keepMapInView(camera, room);
      }
      const hidden = STARTS.flatMap(({ x, y }) => {
        const start = limited({ zoom, panX: x, panY: y });
        return FOG_HEXES.filter((at) => {
          const shown = cameraShowing(start, { ...targetOf(at, start, room), limited });
          const kept = limited(shown);
          const moved = Math.hypot(kept.panX - shown.panX, kept.panY - shown.panY);
          return !isWhole(at, shown, room) || moved > 0.1;
        });
      });
      expect(hidden).toEqual([]);
    },
  );

  it("leaves the camera as it is when the tile is seen whole already", () => {
    const camera = { zoom: 2, panX: 40, panY: -30 };
    const shown = cameraShowing(camera, {
      place: { x: 10, y: 20 },
      reach: { x: 200, y: 200 },
      limited: (each) => each,
    });
    expect(shown).toBe(camera);
  });
});
