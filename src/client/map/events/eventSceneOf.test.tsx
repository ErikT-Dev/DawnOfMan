import { describe, expect, it } from "vitest";
import { eventSceneOf } from "./eventSceneOf";

describe("eventSceneOf", () => {
  it("shows nothing on a tile without an event", () => {
    expect(eventSceneOf([])).toEqual({
      hasStorm: false,
      glows: [],
      hasAnimals: false,
      hasBaskets: false,
    });
  });

  it("shows only the storm on a tile with a storm and another event", () => {
    expect(eventSceneOf(["Inhospitable", "Easy going"])).toEqual({
      hasStorm: true,
      glows: [],
      hasAnimals: false,
      hasBaskets: false,
    });
  });

  it("shows animals, baskets and both glows on an Easy going tile with Plenty", () => {
    expect(eventSceneOf(["Easy going", "Plenty"])).toEqual({
      hasStorm: false,
      glows: ["Easy going", "Plenty"],
      hasAnimals: true,
      hasBaskets: true,
    });
  });
});
