import { describe, expect, it } from "vitest";
import type { HexKey } from "../../../shared/HexKey";
import { CAMERA_TILT } from "../CAMERA_TILT";
import { FOG_HEXES } from "../FOG_HEXES";
import type { MapCamera } from "../MapCamera";
import type { MapRoom } from "../MapRoom";
import { scenePlaceOf } from "../scenePlaceOf";
import type { ScreenOffset } from "../ScreenOffset";
import { TILE_HALF_SIZE } from "../TILE_HALF_SIZE";
import { tilePlaceOf } from "../tilePlaceOf";
import { WHOLE_FOG_CAMERA } from "../WHOLE_FOG_CAMERA";
import { keepMapInView } from "./keepMapInView";

const ROOMS: ReadonlyArray<MapRoom> = [
  { width: 560, height: 480, offset: { x: -20, y: -30 } },
  { width: 700, height: 500, offset: { x: 0, y: 0 } },
  { width: 1100, height: 800, offset: { x: 15, y: -40 } },
  { width: 1700, height: 1150, offset: { x: 0, y: 0 } },
];
const ZOOMS = [1.05, 1.25, 1.5625, 1.8, 2.44, 3.05, 4];
const DIRECTIONS = Array.from(Array(24).keys(), (step) => step * 15);
const LEFT_AND_RIGHT_CORNERS = [0, 15, 165, 180, 195, 345];
const TILES = new Set(FOG_HEXES);
const FAR_AWAY = 100_000;
const SAMPLES_ACROSS = 60;
const ZOOM_THAT_FILLS_EVERY_ROOM = 1.8;

type Case = { readonly room: MapRoom; readonly zoom: number };

const CASES: ReadonlyArray<Case> = ROOMS.flatMap((room) => ZOOMS.map((zoom) => ({ room, zoom })));

function draggedTowards(degrees: number, { room, zoom }: Case): MapCamera {
  const direction = (degrees * Math.PI) / 180;
  const panX = FAR_AWAY * Math.cos(direction);
  const panY = FAR_AWAY * Math.sin(direction);
  return keepMapInView({ zoom, panX, panY }, room);
}

function placeInRoom(at: HexKey, camera: MapCamera, room: MapRoom): ScreenOffset {
  const scene = scenePlaceOf(FOG_HEXES, CAMERA_TILT, camera, room);
  const { x, y } = tilePlaceOf(scene, CAMERA_TILT, at);
  return { x: x - room.offset.x, y: y - room.offset.y };
}

function isOnATile(x: number, z: number): boolean {
  const r = (2 / 3) * z;
  const q = x / Math.sqrt(3) - r / 2;
  const s = -q - r;
  const rounded = { q: Math.round(q), r: Math.round(r), s: Math.round(s) };
  const off = {
    q: Math.abs(rounded.q - q),
    r: Math.abs(rounded.r - r),
    s: Math.abs(rounded.s - s),
  };
  const column = off.q > off.r && off.q > off.s ? -rounded.r - rounded.s : rounded.q;
  const row = off.r > off.q && off.r >= off.s ? -rounded.q - rounded.s : rounded.r;
  return TILES.has(`${column + 0},${row + 0}`);
}

function countedOutsideShare(camera: MapCamera, room: MapRoom): number {
  const scene = scenePlaceOf(FOG_HEXES, CAMERA_TILT, camera, room);
  const middle = tilePlaceOf(scene, CAMERA_TILT, "0,0");
  const steps = Array.from(Array(SAMPLES_ACROSS).keys(), (step) => (step + 0.5) / SAMPLES_ACROSS);
  const outside = steps.flatMap((across) =>
    steps.filter((down) => {
      const x = room.offset.x + (across - 0.5) * room.width - middle.x;
      const y = room.offset.y + (down - 0.5) * room.height - middle.y;
      return !isOnATile(x / scene.scale, y / (scene.scale * Math.cos(CAMERA_TILT)));
    }),
  );
  return outside.length / SAMPLES_ACROSS ** 2;
}

function stepFromTheMiddle(place: number, reach: number): number {
  return Math.min(reach, Math.max(-reach, place)) - place;
}

function sizeOfATile({ room, zoom }: Case): ScreenOffset {
  const { scale } = scenePlaceOf(FOG_HEXES, CAMERA_TILT, { zoom, panX: 0, panY: 0 }, room);
  return { x: TILE_HALF_SIZE.x * scale, y: TILE_HALF_SIZE.y * scale };
}

function hiddenTiles({ room, zoom }: Case): ReadonlyArray<HexKey> {
  const tile = sizeOfATile({ room, zoom });
  const reach = { x: room.width / 2 - tile.x, y: room.height / 2 - tile.y };
  return FOG_HEXES.filter((at) => {
    const { x, y } = placeInRoom(at, { zoom, panX: 0, panY: 0 }, room);
    const panX = stepFromTheMiddle(x, reach.x);
    const panY = stepFromTheMiddle(y, reach.y);
    const shown = placeInRoom(at, keepMapInView({ zoom, panX, panY }, room), room);
    return Math.abs(shown.x) > reach.x + 0.01 || Math.abs(shown.y) > reach.y + 0.01;
  });
}

describe("the limit of the map", () => {
  it.each(CASES)(
    "lets every tile be seen whole at zoom $zoom in a room $room.width wide",
    (shown) => {
      expect(hiddenTiles(shown)).toEqual([]);
    },
  );

  it.each(ROOMS)(
    "stops with about 10% of a room $width wide outside, a little more at the corners",
    (room) => {
      for (const zoom of ZOOMS.filter((each) => each >= ZOOM_THAT_FILLS_EVERY_ROOM)) {
        for (const degrees of DIRECTIONS) {
          const share = countedOutsideShare(draggedTowards(degrees, { room, zoom }), room);
          const most = LEFT_AND_RIGHT_CORNERS.includes(degrees) ? 0.15 : 0.12;
          expect(share, `towards ${degrees} at zoom ${zoom}`).toBeGreaterThan(0.08);
          expect(share, `towards ${degrees} at zoom ${zoom}`).toBeLessThan(most);
        }
      }
    },
  );

  it("leaves a camera inside the limit as it is", () => {
    const [room] = ROOMS;
    const camera = { zoom: 2.44, panX: 60, panY: -40 };
    expect(room === undefined ? null : keepMapInView(camera, room)).toBe(camera);
  });

  it("stays at the edge when it is dragged further, and slides along it", () => {
    for (const room of ROOMS) {
      const atTheTop = keepMapInView({ zoom: 2.44, panX: 0, panY: FAR_AWAY }, room);
      expect(atTheTop.panX).toBeCloseTo(0);
      const again = keepMapInView({ ...atTheTop, panY: atTheTop.panY + 500 }, room);
      expect(again.panX).toBeCloseTo(0);
      expect(again.panY).toBeCloseTo(atTheTop.panY);
      const along = keepMapInView({ ...atTheTop, panX: 50, panY: FAR_AWAY }, room);
      expect(along.panX).toBeGreaterThanOrEqual(0);
      expect(along.panY).toBeCloseTo(atTheTop.panY, -1);
    }
  });

  it("comes nearer to the middle as more of the outside shows by itself", () => {
    for (const room of ROOMS) {
      const [near, nearer] = [1.25, 1.05].map((zoom) => {
        const { panX, panY } = draggedTowards(0, { room, zoom });
        return Math.hypot(panX, panY);
      });
      expect(nearer).toBeLessThanOrEqual(near ?? 0);
      expect(keepMapInView({ zoom: 1, panX: 300, panY: -200 }, room)).toEqual(WHOLE_FOG_CAMERA);
    }
  });
});
