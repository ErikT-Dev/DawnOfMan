import { describe, expect, it } from "vitest";
import { ANIMAL_VERSIONS } from "./ANIMAL_VERSIONS";

describe("ANIMAL_VERSIONS", () => {
  it("has a deer, a small animal and a bird in every version", () => {
    for (const { deer, small, bird } of ANIMAL_VERSIONS) {
      expect(deer.animal).toMatch(/^deer/);
      expect(small.animal).toMatch(/^(badger|fox|rabbit)$/);
      expect(bird.animal).toMatch(/^bird/);
    }
  });

  it("puts the deer and the small animal on different sides", () => {
    for (const { deer, small } of ANIMAL_VERSIONS) {
      expect(deer.right * small.right).toBeLessThan(0);
    }
  });
});
