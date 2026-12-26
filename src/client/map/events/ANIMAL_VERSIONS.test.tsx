import { describe, expect, it } from "vitest";
import { ANIMAL_DRAWINGS } from "./ANIMAL_DRAWINGS";
import { ANIMAL_VERSIONS } from "./ANIMAL_VERSIONS";
import { animalSvg } from "./animalSvg";

const PLACEHOLDER_COLOUR = "var-";

describe("ANIMAL_VERSIONS", () => {
  it("has a deer, a small animal and a bird in every version", () => {
    for (const { deer, small, bird } of ANIMAL_VERSIONS) {
      expect(deer.animal).toMatch(/^deer-/);
      expect(small.animal).toMatch(/^(badger|fox|rabbit)-/);
      expect(bird.animal).toMatch(/^bird-/);
    }
  });

  it("shows every drawn animal somewhere", () => {
    const shown = ANIMAL_VERSIONS.flatMap(({ deer, small, bird }) => [
      deer.animal,
      small.animal,
      bird.animal,
    ]);
    expect([...new Set(shown)].toSorted()).toEqual(Object.keys(ANIMAL_DRAWINGS).toSorted());
  });

  it("paints every bird in its plumage", () => {
    for (const { bird, plumage } of ANIMAL_VERSIONS) {
      expect(animalSvg(bird.animal, plumage)).not.toContain(PLACEHOLDER_COLOUR);
    }
  });
});
