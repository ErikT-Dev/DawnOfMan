import { readFileSync } from "node:fs";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { describe, expect, it } from "vitest";
import type { FaceUpHexView } from "../../shared/FaceUpHexView";
import type { HexKey } from "../../shared/HexKey";
import { LAND_TYPES } from "../../shared/LAND_TYPES";
import type { LandType } from "../../shared/LandType";
import { mapModelsOf } from "./mapModelsOf";
import { tileModelNameOf } from "./tileModelNameOf";

const ISLAND_KEYS: ReadonlyArray<HexKey> = Array.from({ length: 81 }, (unused, index) => {
  const q = (index % 9) - 4;
  const r = Math.floor(index / 9) - 4;
  return `${q},${r}` as const;
});

function hexOf(land: LandType, at: HexKey): FaceUpHexView {
  return {
    kind: "face_up",
    at,
    hex: 1,
    land,
    forage: "Food",
    extra: "Waterbody",
    effect: { Food: 2 },
    exhaustedBy: null,
    isRecovered: false,
    eventSpot: null,
    needsPlentyChoice: false,
  };
}

function bytesOf(path: string): ArrayBuffer {
  const file = readFileSync(path);
  const bytes = new Uint8Array(new ArrayBuffer(file.byteLength));
  bytes.set(file);
  return bytes.buffer;
}

function namesFor(land: LandType): ReadonlyArray<string> {
  return ISLAND_KEYS.map((at) => tileModelNameOf(hexOf(land, at)));
}

describe("tileModelNameOf", () => {
  it("gives every face-up hex of every land type a tile model in the exported tiles", async () => {
    const loaded = await new GLTFLoader().parseAsync(bytesOf("public/models/tiles.glb"), "");
    const models = mapModelsOf([loaded.scene]);
    const missing = LAND_TYPES.flatMap((land) => namesFor(land)).filter(
      (name) => models[name] === undefined,
    );
    expect(missing).toEqual([]);
  });

  it("uses three variants of each land type and two of the Sea across the island", () => {
    const counts = LAND_TYPES.map((land) => [land, new Set(namesFor(land)).size] as const);
    expect(counts).toEqual(LAND_TYPES.map((land) => [land, land === "Sea" ? 2 : 3] as const));
  });

  it("gives a face-down hex the back of a tile", () => {
    expect(tileModelNameOf({ kind: "face_down", at: "0,0" })).toBe("face-down");
  });

  it("exports the face-down tile and the three coast pieces with the tiles", async () => {
    const loaded = await new GLTFLoader().parseAsync(bytesOf("public/models/tiles.glb"), "");
    const models = mapModelsOf([loaded.scene]);
    const names = ["face-down", "coast-1", "coast-2", "coast-3"];
    expect(names.filter((name) => models[name] === undefined)).toEqual([]);
  });
});
