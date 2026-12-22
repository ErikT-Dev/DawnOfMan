import { readFileSync } from "node:fs";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { describe, expect, it } from "vitest";
import { UNIT_KINDS } from "../../shared/UNIT_KINDS";
import type { UnitKind } from "../../shared/UnitKind";
import type { UnitView } from "../../shared/UnitView";
import { mapModelsOf } from "./mapModelsOf";
import { TRIBE_MATERIAL } from "./TRIBE_MATERIAL";
import { unitModelNameOf } from "./unitModelNameOf";

function unitOf(kind: UnitKind, isTapped: boolean): UnitView {
  return { kind, at: "0,0", movesUsed: 0, isTapped, isNew: false };
}

const EVERY_UNIT = UNIT_KINDS.flatMap((kind) => [unitOf(kind, false), unitOf(kind, true)]);

describe("unitModelNameOf", () => {
  it("names a standing and a seated model for every unit kind", () => {
    expect(EVERY_UNIT.map(unitModelNameOf)).toEqual([
      "human",
      "human-tapped",
      "warrior",
      "warrior-tapped",
      "leader",
      "leader-tapped",
    ]);
  });

  it("finds every unit model in the exported units with a part in the tribe colour", async () => {
    const file = new Uint8Array(readFileSync("public/models/units.glb"));
    const models = mapModelsOf([(await new GLTFLoader().parseAsync(file.buffer, "")).scene]);
    const withoutTribePart = EVERY_UNIT.map(unitModelNameOf).filter(
      (name) => !(models[name] ?? []).some((part) => part.material.name === TRIBE_MATERIAL),
    );
    expect(withoutTribePart).toEqual([]);
  });
});
