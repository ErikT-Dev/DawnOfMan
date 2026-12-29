import { expect, it } from "vitest";
import type { FaceUpHexView } from "../../../shared/FaceUpHexView";
import { paintingNameOnHex } from "./paintingNameOnHex";

const FOREST: FaceUpHexView = {
  kind: "face_up",
  at: "0,0",
  hex: 1,
  land: "Forest",
  forage: "Food",
  extra: "Nuts",
  effect: {},
  exhaustedBy: null,
  isRecovered: false,
  eventSpot: null,
  needsPlentyChoice: false,
};

it("shows the grey and cracked look only on an exhausted hex", () => {
  expect(paintingNameOnHex(FOREST, "forest-1")).toBe("forest-1");
  expect(paintingNameOnHex({ ...FOREST, exhaustedBy: 2 }, "forest-1")).toBe("forest-1-exhausted");
  expect(paintingNameOnHex({ kind: "face_down", at: "0,0" }, "beach-east-1")).toBe("beach-east-1");
  expect(paintingNameOnHex(undefined, "shore-east-1")).toBe("shore-east-1");
});
