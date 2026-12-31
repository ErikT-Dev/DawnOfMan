import { describe, expect, it } from "vitest";
import type { MapCamera } from "../MapCamera";
import type { ScreenSize } from "../ScreenSize";
import { keepMapInView } from "./keepMapInView";
import { panToTheEdge } from "./panToTheEdge";

const ROOMS: ReadonlyArray<ScreenSize> = [
  { width: 560, height: 480 },
  { width: 1100, height: 800 },
  { width: 1700, height: 1150 },
];
const ZOOMS = [1.25, 2.44, 4];
const CASES = ROOMS.flatMap((room) => ZOOMS.map((zoom) => ({ room, zoom, width: room.width })));
const DIRECTIONS = Array.from(Array(8).keys(), (step) => ((step + 0.3) * Math.PI) / 4);
const STRAIGHT = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];
const FAR = 100_000;

function placesAtTheEdge(zoom: number, room: ScreenSize): ReadonlyArray<MapCamera> {
  return DIRECTIONS.map((direction) =>
    keepMapInView({ zoom, panX: FAR * Math.cos(direction), panY: FAR * Math.sin(direction) }, room),
  );
}

describe("moving the map against its edge", () => {
  it.each(CASES)(
    "moves only the way it is dragged at zoom $zoom in a room $width wide",
    ({ room, zoom }) => {
      for (const start of placesAtTheEdge(zoom, room)) {
        for (const { x, y } of STRAIGHT) {
          const { panX, panY } = panToTheEdge(start, { x: x * 500, y: y * 500 }, room);
          expect(x === 0 ? panX : panY).toBeCloseTo(x === 0 ? start.panX : start.panY, 1);
          expect((panX - start.panX) * x).toBeGreaterThan(-0.05);
          expect((panY - start.panY) * y).toBeGreaterThan(-0.05);
        }
      }
    },
  );

  it.each(CASES)(
    "stays where it stopped when it is dragged further at zoom $zoom in a room $width wide",
    ({ room, zoom }) => {
      for (const start of placesAtTheEdge(zoom, room)) {
        for (const { x, y } of STRAIGHT) {
          const stopped = panToTheEdge(start, { x: x * FAR, y: y * FAR }, room);
          const further = panToTheEdge(stopped, { x: x * 500, y: y * 500 }, room);
          expect(further.panX).toBeCloseTo(stopped.panX, 1);
          expect(further.panY).toBeCloseTo(stopped.panY, 1);
          expect(keepMapInView(stopped, room).panX).toBeCloseTo(stopped.panX, 1);
          expect(keepMapInView(stopped, room).panY).toBeCloseTo(stopped.panY, 1);
        }
      }
    },
  );

  it("moves along a slanting part of the edge when it is dragged that way", () => {
    const [room = { width: 560, height: 480 }] = ROOMS;
    const start = keepMapInView({ zoom: 2.44, panX: FAR, panY: FAR / 2 }, room);
    const along = panToTheEdge(start, { x: 100, y: -100 }, room);
    expect(along.panY).toBeLessThan(start.panY - 20);
    expect(along.panY).toBeGreaterThanOrEqual(start.panY - 100.01);
    expect(along.panX).toBeGreaterThan(start.panX);
  });

  it("moves freely inside the edge", () => {
    const [room = { width: 560, height: 480 }] = ROOMS;
    const moved = panToTheEdge({ zoom: 2.44, panX: 10, panY: 0 }, { x: 30, y: -20 }, room);
    expect(moved).toEqual({ zoom: 2.44, panX: 40, panY: -20 });
  });
});
