import { expect, it } from "vitest";
import { sampleView } from "../../../hosts/testing/sampleView";
import type { HexKey } from "../../../shared/HexKey";
import { sampleTribe } from "../../../shared/testing/sampleTribe";
import { eventRoomOf } from "./eventRoomOf";

const UNITS_AT: ReadonlyArray<HexKey> = ["1,0", "2,0", "3,0", "4,0"];
const VIEW = {
  ...sampleView(1),
  tribes: [
    sampleTribe(1, UNITS_AT, {
      settlements: (["2,0", "4,0", "5,0", "6,0"] as const).map((at) => ({
        at,
        level: "village" as const,
      })),
      domesticated: (["3,0", "4,0", "6,0", "7,0"] as const).map((at) => ({
        at,
        kind: "grains" as const,
      })),
    }),
  ],
};

it("leaves an event the part of its tile that no unit, settlement, pen or field takes", () => {
  const rooms = (["0,0", "1,0", "5,0", "7,0", "2,0", "3,0", "6,0", "4,0"] as const).map((at) =>
    eventRoomOf(VIEW, at),
  );
  expect(rooms).toEqual([
    "whole tile",
    "both sides",
    "both sides",
    "both sides",
    "right side",
    "right side",
    "left side",
    "none",
  ]);
});
