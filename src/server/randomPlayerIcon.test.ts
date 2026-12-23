import { describe, expect, it } from "vitest";
import { hasEnoughIconContrast } from "../shared/hasEnoughIconContrast";
import { randomPlayerIcon } from "./randomPlayerIcon";

describe("the icon of a new account", () => {
  it("is random and always has enough contrast", () => {
    const icons = Array.from({ length: 200 }, randomPlayerIcon);

    expect(icons.every(hasEnoughIconContrast)).toBe(true);
    expect(new Set(icons.map(({ picture }) => picture)).size).toBeGreaterThan(5);
    expect(new Set(icons.map(({ color }) => color)).size).toBeGreaterThan(100);
  });
});
