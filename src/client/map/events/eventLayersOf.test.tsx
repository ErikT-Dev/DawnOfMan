import { describe, expect, it } from "vitest";
import { EVENT_SPOT_NAMES } from "../../../shared/EVENT_SPOT_NAMES";
import type { HexKey } from "../../../shared/HexKey";
import { hexNeighbours } from "../../hexNeighbours";
import { FOG_HEXES } from "../FOG_HEXES";
import { MAP_PAINTINGS } from "../paintings/MAP_PAINTINGS";
import { eventLayersOf } from "./eventLayersOf";
import type { EventRoom } from "./EventRoom";

const ROOMS: ReadonlyArray<EventRoom> = [
  "whole tile",
  "both sides",
  "left side",
  "right side",
  "none",
];
const ALONE = { room: "whole tile", isSettled: false, isSelected: false } as const;
const HALF_A_SMALL_BOARD = 75;

function lookOf(spot: (typeof EVENT_SPOT_NAMES)[number], at: HexKey): string {
  return JSON.stringify(eventLayersOf({ ...ALONE, at, spot }));
}

describe("eventLayersOf", () => {
  it("uses every loaded painting of the events, and no other", () => {
    const loaded = MAP_PAINTINGS.filter(({ layer }) => layer === "event").map(({ name }) => name);
    const used = FOG_HEXES.flatMap((at) =>
      EVENT_SPOT_NAMES.flatMap((spot) =>
        eventLayersOf({ ...ALONE, at, spot }).map(({ painting }) => painting),
      ),
    );
    expect(new Set(used)).toEqual(new Set(loaded));
  });

  it("shows every event in 6 versions, never the same on tiles next to each other", () => {
    for (const spot of EVENT_SPOT_NAMES) {
      expect(new Set(FOG_HEXES.map((at) => lookOf(spot, at))).size).toBe(6);
      const alike = FOG_HEXES.flatMap((at) =>
        hexNeighbours(at).filter((next) => lookOf(spot, at) === lookOf(spot, next)),
      );
      expect(alike).toEqual([]);
    }
  });

  it("stands animals and baskets beside the board of a tile with a piece, on the free side", () => {
    for (const at of FOG_HEXES) {
      for (const spot of ["Easy going", "Plenty"] as const) {
        const [left, right] = (["left side", "right side"] as const).map((room) =>
          eventLayersOf({ ...ALONE, at, spot, room })
            .slice(1)
            .map(({ place }) => place.right),
        );
        expect(Math.max(...(left ?? []))).toBeLessThan(-HALF_A_SMALL_BOARD);
        expect(Math.min(...(right ?? []))).toBeGreaterThan(HALF_A_SMALL_BOARD);
      }
    }
  });

  it("gives everything on one tile a place of its own in the drawing order", () => {
    for (const room of ROOMS) {
      for (const spot of EVENT_SPOT_NAMES) {
        const orders = eventLayersOf({ ...ALONE, at: "0,0", spot, room }).map(
          ({ layerOrder }) => layerOrder,
        );
        expect(new Set(orders).size).toBe(orders.length);
      }
    }
  });

  it("draws the edge inside a settlement's outline, and inside the selection's", () => {
    const [whole, settled, selected] = [
      ALONE,
      { ...ALONE, isSettled: true },
      { ...ALONE, isSettled: true, isSelected: true },
    ].map((tile) => eventLayersOf({ ...tile, at: "0,0", spot: "Plenty" })[0]?.place.size ?? 0);
    expect([whole, settled, selected]).toEqual([1, 0.91, 0.76]);
  });
});
