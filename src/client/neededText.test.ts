import { describe, expect, it } from "vitest";
import { neededText } from "./neededText";

describe("neededText", () => {
  it("names each part of the price that is missing, in the order of the boards", () => {
    expect(neededText({ Action: 1 })).toBe("Needs 1 Action");
    expect(neededText({ Influence: 2, Food: 3 })).toBe("Needs 3 Food and 2 Influence");
    expect(neededText({ Experience: 5, Health: 2, Action: 1 })).toBe(
      "Needs 2 Health, 1 Action and 5 Experience",
    );
  });
});
