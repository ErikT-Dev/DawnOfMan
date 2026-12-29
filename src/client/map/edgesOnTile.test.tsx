import { expect, it } from "vitest";
import { sampleView } from "../../hosts/testing/sampleView";
import type { EventSpot } from "../../shared/EventSpot";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleTribe } from "../../shared/testing/sampleTribe";
import { edgesOnTile } from "./edgesOnTile";

const VIEW = sampleView(1);
const AT = VIEW.hexes.find(({ kind }) => kind === "face_up")?.at ?? "0,0";

function viewWith(eventSpot: EventSpot | null, isSettled: boolean): PlayerView {
  const settlements = isSettled ? [{ level: "village", at: AT } as const] : [];
  return {
    ...VIEW,
    hexes: VIEW.hexes.map((hex) =>
      hex.at === AT && hex.kind === "face_up" ? { ...hex, eventSpot } : hex,
    ),
    tribes: [sampleTribe(1, [], { settlements })],
  };
}

it("counts the edges that a tile's glow stays inside of: a settlement's, an event's and the search's", () => {
  expect(edgesOnTile(viewWith(null, false), AT, null)).toBe(0);
  expect(edgesOnTile(viewWith("Inhospitable", false), AT, [])).toBe(0);
  expect(edgesOnTile(viewWith("Easy going", false), AT, null)).toBe(1);
  expect(edgesOnTile(viewWith("Plenty", true), AT, null)).toBe(2);
  expect(edgesOnTile(viewWith("Plenty", true), AT, [AT])).toBe(3);
});
