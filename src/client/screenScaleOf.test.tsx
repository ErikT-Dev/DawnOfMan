import { describe, expect, it } from "vitest";
import { screenScaleOf } from "./screenScaleOf";

describe("screenScaleOf", () => {
  it("keeps the design size at 1920 by 1080 and below it", () => {
    expect(screenScaleOf(1920, 1080)).toBe(1);
    expect(screenScaleOf(1280, 720)).toBe(1);
  });

  it("scales up evenly by the smaller of the two ratios on a larger screen", () => {
    expect(screenScaleOf(2560, 1440)).toBeCloseTo(4 / 3);
    expect(screenScaleOf(2560, 1080)).toBe(1);
    expect(screenScaleOf(2400, 1440)).toBeCloseTo(1.25);
  });
});
