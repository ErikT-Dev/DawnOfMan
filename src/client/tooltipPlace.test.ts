import { describe, expect, it } from "vitest";
import { tooltipPlace } from "./tooltipPlace";

const SCREEN = { width: 1920, height: 1080, scale: 1 };

describe("tooltipPlace", () => {
  it("stands above the middle of the button", () => {
    const button = { left: 500, right: 700, top: 400, bottom: 432 };
    expect(tooltipPlace(button, SCREEN)).toEqual({ left: 600, bottom: 686, maxWidth: 280 });
  });

  it("stands below a button near the top of the screen", () => {
    const button = { left: 500, right: 700, top: 20, bottom: 52 };
    expect(tooltipPlace(button, SCREEN)).toEqual({ left: 600, top: 58, maxWidth: 280 });
  });

  it("stays whole on the screen beside its edges, also on a screen that is scaled up", () => {
    const atLeft = { left: 10, right: 60, top: 400, bottom: 432 };
    const atRight = { left: 2500, right: 2550, top: 800, bottom: 864 };
    const large = { width: 2560, height: 1440, scale: 4 / 3 };
    expect(tooltipPlace(atLeft, SCREEN).left).toBe(148);
    expect(tooltipPlace(atRight, large).left).toBe(1772);
  });
});
