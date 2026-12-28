import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import type { FoodPrice } from "../shared/FoodPrice";
import type { PlayerView } from "../shared/PlayerView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";
import { pressInList } from "./testing/pressInList";
import { withTileChoices } from "./testing/withTileChoices";

const PAID_IN_HEALTH: ReadonlyArray<FoodPrice> = [
  { action: { type: "scout" }, food: 0, health: 1, missingFood: 1 },
  { action: { type: "forage", at: "0,0" }, food: 3, health: 5, missingFood: 3 },
  { action: { type: "receive_spirit_guidance", number: 4 }, food: 3, health: 6, missingFood: 6 },
  { action: { type: "use_ability", tech: "Cheese" }, food: 1, health: 1, missingFood: 1 },
];

function openWithPrices(foodPrices: ReadonlyArray<FoodPrice>): void {
  const view = sampleView(1);
  const abilities = [
    {
      kind: "ability",
      tech: "Cheese",
      text: "Ability: -2 Food +1 Morale (limit 1)",
      choices: [],
      usesLeft: 1,
    },
  ] as const;
  const priced: PlayerView = {
    ...view,
    hexes: [...view.hexes, { kind: "face_down", at: "-1,0" }],
    tribes: [sampleTribe(1, ["0,0"], { abilities }), sampleTribe(2, [])],
    own: { ...view.own, foodPrices },
  };
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, withTileChoices(priced, { units: { "0,0": { scout: ["-1,0"] } } }));
  pressInList("Your units", "Human in Forest");
}

function spiritGuidance4(): string | null {
  pressButton("Traditions");
  const list = within(screen.getByRole("list", { name: "Spirit guidances" }));
  return list.getByRole("button", { name: /^Receive spirit guidance 4,/u }).textContent;
}

describe("GameScreen prices when Food is missing", () => {
  it("shows on each button the Food and Health the player would pay", () => {
    openWithPrices(PAID_IN_HEALTH);
    for (const name of [
      "Scout: -1 Health",
      "Forage the land: -3 Food -5 Health",
      "Use Cheese: -1 Food -1 Health",
    ]) {
      expect(screen.getByRole("button", { name })).toBeDefined();
    }
    expect(spiritGuidance4()).toBe("4-3 Food -6 Health");
  });

  it("names the actions without a price while the tribe has the Food", () => {
    openWithPrices(PAID_IN_HEALTH.map((price) => ({ ...price, missingFood: 0 })));
    for (const name of ["Scout", "Forage the land", "Use Cheese"]) {
      expect(screen.getByRole("button", { name })).toBeDefined();
    }
    expect(spiritGuidance4()).toBe("4-9 Food");
  });

  it("keeps the hex's own price on its board", () => {
    openWithPrices(PAID_IN_HEALTH);
    expect(screen.getByLabelText("Hex board").textContent).toContain("Foraging gives+3 Food");
    fireEvent.click(screen.getByRole("button", { name: "Forage the land: -3 Food -5 Health" }));
    expect(screen.getByRole("status").textContent).toBe("Foraging the hex.");
  });
});
