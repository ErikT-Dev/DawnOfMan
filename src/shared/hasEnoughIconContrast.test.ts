import { describe, expect, it } from "vitest";
import { contrastBetween } from "./contrastBetween";
import { hasEnoughIconContrast } from "./hasEnoughIconContrast";

describe("the contrast of an icon's two colours", () => {
  it("is 21 for black and white and 1 for one colour twice, in either order", () => {
    expect(contrastBetween("#000000", "#ffffff")).toBeCloseTo(21);
    expect(contrastBetween("#ffffff", "#000000")).toBeCloseTo(21);
    expect(contrastBetween("#3a7bd5", "#3a7bd5")).toBe(1);
  });

  it("weighs green over red over blue", () => {
    const contrasts = ["#00ff00", "#ff0000", "#0000ff"].map((color) =>
      contrastBetween(color, "#000000"),
    );
    expect(contrasts.map((contrast) => contrast.toFixed(2))).toEqual(["15.30", "5.25", "2.44"]);
  });

  it("is enough from 3 to 1", () => {
    expect(hasEnoughIconContrast({ color: "#ffffff", background: "#949494" })).toBe(true);
    expect(hasEnoughIconContrast({ color: "#ffffff", background: "#959595" })).toBe(false);
  });
});
