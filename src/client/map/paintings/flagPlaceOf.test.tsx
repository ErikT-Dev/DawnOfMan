import { expect, it } from "vitest";
import { DOMESTICATIONS } from "../../../shared/DOMESTICATIONS";
import { SEATS } from "../../../shared/SEATS";
import { flagPlaceOf } from "./flagPlaceOf";

it("gives the flags of all tribes on one pen or field a place each, also beside a settlement", () => {
  for (const kind of DOMESTICATIONS) {
    for (const isBesideASettlement of [false, true]) {
      const places = [...SEATS.keys()].map((rank) => flagPlaceOf(kind, rank, isBesideASettlement));
      expect(new Set(places.map(({ right, down }) => `${right},${down}`)).size).toBe(SEATS.length);
    }
  }
});

it("makes the flags smaller beside a settlement", () => {
  expect(flagPlaceOf("grains", 0, true).size).toBeLessThan(flagPlaceOf("grains", 0, false).size);
});
