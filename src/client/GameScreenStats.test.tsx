import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { Learnings } from "../shared/Learnings";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";

const LEARNINGS: Learnings = {
  foraging: [
    { hexes: "Skill", connectedTo: null, gain: { Skill: 2 }, from: ["Walking Upright", "Digging"] },
    { hexes: "Leafy Greens", connectedTo: null, gain: { Food: 1 }, from: ["Greens Eating"] },
    { hexes: "Berries", connectedTo: null, gain: { Food: 1 }, from: ["Berry Eating"] },
    {
      hexes: "Culture",
      connectedTo: "Your home terrain",
      gain: { Culture: 3 },
      from: ["Stone Circle", "Stone Circle"],
    },
  ],
  bonuses: [{ text: "Scouting +1 Food", from: ["Migration"] }],
  lasting: [
    { kind: "unlocked", part: "trade", from: { kind: "age", age: 1 } },
    {
      kind: "home_terrain",
      terrain: "Shrublands",
      from: { kind: "tradition", tradition: "Choose home terrain", times: 1 },
    },
    {
      kind: "change",
      change: "food_limit",
      amount: 3,
      from: { kind: "tradition", tradition: "Better storage", times: 2 },
    },
    {
      kind: "change",
      change: "upkeep_level",
      amount: -1,
      from: { kind: "spirit_guidance", guidance: 3 },
    },
    { kind: "domestication", domestication: "animals" },
  ],
};

function lineTexts(learnings: HTMLElement, group: string): ReadonlyArray<string> {
  return within(within(learnings).getByLabelText(group))
    .getAllByRole("term")
    .map((term) => `${term.textContent}: ${term.nextElementSibling?.textContent ?? ""}`);
}

function viewWithLearnings(): PlayerView {
  const view = sampleView(1);
  return {
    ...view,
    tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["1,0"])],
    own: { ...view.own, learnings: LEARNINGS },
  };
}

describe("the stats panel", () => {
  it("shows the player's Learnings by group, each line with where it came from", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, viewWithLearnings());
    const board = screen.getByRole("region", { name: "Your board" });
    const resources = within(board).getByRole("list", { name: "Resources" });
    expect(within(resources).getByRole("img", { name: "Skill" })).toBeDefined();
    const learnings = within(board).getByRole("region", { name: "Learnings" });
    expect(lineTexts(learnings, "Foraging")).toEqual([
      "Skill: +2 SkillFrom Walking Upright, Digging",
      "Leafy Greens, Berries: +1 FoodFrom Greens Eating, Berry Eating",
      "Culture, connected to Your home terrain: +3 CultureFrom Stone Circle (twice)",
    ]);
    expect(lineTexts(learnings, "Abilities and bonuses")).toEqual([
      "Scouting +1 Food: From Migration",
    ]);
    expect(lineTexts(learnings, "Lasting")).toEqual([
      "Unlocked: tradeAge 1",
      "Home terrain: ShrublandsTradition Choose home terrain",
      "Food limit: +3Tradition Better storage, 2 times",
      "Upkeep level: -1Spirit guidance 3",
      "Domesticated: animalsDomestication",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    const other = screen.getByRole("region", { name: "Bob's board" });
    expect(within(other).queryByRole("region", { name: "Learnings" })).toBeNull();
  });

  it("says when the tribe has learned nothing for good yet", () => {
    const rooms = new FakeGameRooms();
    openGameScreen(rooms);
    deliverView(rooms, sampleView(1));
    const learnings = screen.getByRole("region", { name: "Learnings" });
    expect(learnings.textContent).toBe("LearningsNothing learned for good yet.");
  });
});
