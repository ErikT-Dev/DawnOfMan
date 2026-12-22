import { BoxGeometry, MeshStandardMaterial } from "three";
import { describe, expect, it } from "vitest";
import { withMovingWater } from "./withMovingWater";

describe("withMovingWater", () => {
  const geometry = new BoxGeometry();
  const palette = new MeshStandardMaterial({ name: "palette" });
  const models = {
    "sea-1": [{ geometry, material: palette }],
    "coast-2": [{ geometry, material: palette }],
    "forest-1": [{ geometry, material: palette }],
  };

  it("gives the sea and coast models a moving copy of their material on the same geometry", () => {
    const moving = withMovingWater(models);
    for (const name of ["sea-1", "coast-2"]) {
      const [part] = moving[name] ?? [];
      expect(part?.geometry).toBe(geometry);
      expect(part?.material).not.toBe(palette);
      expect(part?.material.name).toBe("palette");
    }
  });

  it("leaves the land models and the shared material as they were", () => {
    const moving = withMovingWater(models);
    expect(moving["forest-1"]).toBe(models["forest-1"]);
    expect(palette.customProgramCacheKey()).not.toContain("moving-water");
  });

  it("compiles the sea and the coast as different programs", () => {
    const moving = withMovingWater(models);
    const keys = ["sea-1", "coast-2"].map((name) =>
      moving[name]?.[0]?.material.customProgramCacheKey(),
    );
    expect(new Set(keys).size).toBe(2);
  });
});
