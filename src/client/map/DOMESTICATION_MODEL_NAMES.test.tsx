import { readFileSync } from "node:fs";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { describe, expect, it } from "vitest";
import { DOMESTICATIONS } from "../../shared/DOMESTICATIONS";
import { SETTLEMENT_LEVELS } from "../../shared/SETTLEMENT_LEVELS";
import { DOMESTICATION_MODEL_NAMES } from "./DOMESTICATION_MODEL_NAMES";
import { mapModelsOf } from "./mapModelsOf";
import { TRIBE_MATERIAL } from "./TRIBE_MATERIAL";

const EVERY_HOLDING_MODEL = [
  ...SETTLEMENT_LEVELS,
  ...DOMESTICATIONS.map((kind) => DOMESTICATION_MODEL_NAMES[kind]),
];

describe("DOMESTICATION_MODEL_NAMES", () => {
  it("names the pen and the field", () => {
    expect(DOMESTICATIONS.map((kind) => DOMESTICATION_MODEL_NAMES[kind])).toEqual(["pen", "field"]);
  });

  it("finds every settlement level and domestication in the exported settlements with a part in the tribe colour", async () => {
    const file = new Uint8Array(readFileSync("public/models/settlements.glb"));
    const models = mapModelsOf([(await new GLTFLoader().parseAsync(file.buffer, "")).scene]);
    const withoutTribePart = EVERY_HOLDING_MODEL.filter(
      (name) => !(models[name] ?? []).some((part) => part.material.name === TRIBE_MATERIAL),
    );
    expect(withoutTribePart).toEqual([]);
  });
});
