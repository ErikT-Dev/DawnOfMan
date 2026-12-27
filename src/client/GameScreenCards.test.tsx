import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../shared/ReasonCode";
import type { TribeView } from "../shared/TribeView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { REASON_TEXTS } from "./REASON_TEXTS";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openDiscoveries } from "./testing/openDiscoveries";
import { openGameScreen } from "./testing/openGameScreen";
import { choicesIn } from "./testing/choicesIn";
import { pressChoice } from "./testing/pressChoice";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

function openWithView(view: PlayerView): FakeGameRooms {
  const rooms = new FakeGameRooms();
  openGameScreen(rooms);
  deliverView(rooms, view);
  return rooms;
}

function viewWithTribes(own: Partial<TribeView>, other: Partial<TribeView> = {}): PlayerView {
  return {
    ...sampleView(1),
    tribes: [sampleTribe(1, ["0,0"], own), sampleTribe(2, ["1,0"], other)],
  };
}

function reject(rooms: FakeGameRooms, reason: ReasonCode): void {
  act(() => {
    rooms.room.deliver({
      type: "rejected",
      protocolVersion: PROTOCOL_VERSION,
      actionId: FIRST_ACTION,
      reason,
    });
  });
}

function buttonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .queryAllByRole("button")
    .filter((button) => !button.matches(":disabled"))
    .map((button) => button.getAttribute("aria-label") ?? button.textContent)
    .filter((name) => !name.startsWith("Picture of "));
}

describe("GameScreen discovery cards", () => {
  it("shows each card of the row with its techs and takes one on the player's turn", () => {
    const rooms = openWithView(sampleView(1));
    openDiscoveries();
    expect(screen.getByRole("list", { name: "Card 7 techs" }).textContent).toBe(
      "Different SoundsCulture +1 Culture" +
        "Body LanguageMaster: increase Action count by 1" +
        "Mating CallBirth +1 Food",
    );
    expect(buttonNames("Card row")).toEqual([
      "Take · -1 Influence, card 4",
      "Take · -1 Influence, card 7",
      "Take · -1 Influence, card 9",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Take · -1 Influence, card 7" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "take_card", card: 7, stateVersion: 1 }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Taking the card.");
    reject(rooms, "holding_places_full");
    expect(screen.getByRole("alert").textContent).toContain(REASON_TEXTS.holding_places_full);
  });

  it("offers no card controls in another player's turn", () => {
    openWithView({
      ...viewWithTribes(
        { cards: [{ card: 25, discovered: ["Fire Control"], mastered: [], chosen: {} }] },
        { cards: [{ card: 7, discovered: [], mastered: [], chosen: {} }] },
      ),
      turn: 2,
    });
    openDiscoveries();
    expect(buttonNames("Card row")).toEqual([]);
    expect(buttonNames("Cards held")).toEqual([]);
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(screen.queryByRole("list", { name: "Mastering" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    expect(buttonNames("Cards held")).toEqual([]);
  });

  it("steals from another tribe only a card with a price, which its button shows in full", () => {
    const view = viewWithTribes(
      {},
      {
        cards: [
          { card: 7, discovered: [], mastered: [], chosen: {} },
          { card: 4, discovered: ["Animal Matter"], mastered: [], chosen: {} },
        ],
      },
    );
    const rooms = openWithView({
      ...view,
      own: { ...view.own, stealPrices: [{ card: 7, influence: 4 }] },
    });
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    expect(buttonNames("Cards held")).toEqual(["Steal: 4 Influence, card 7"]);
    fireEvent.click(screen.getByRole("button", { name: "Steal: 4 Influence, card 7" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "steal_card", card: 7 }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Stealing the card.");
  });

  it("discovers the techs ticked, with the option chosen for a Choose one tech", () => {
    const rooms = openWithView(
      viewWithTribes({
        cards: [{ card: 25, discovered: ["Fire Control"], mastered: [], chosen: {} }],
      }),
    );
    openDiscoveries();
    const discover = screen.getByRole("list", { name: "Cards held" });
    expect(
      within(discover)
        .getAllByRole("checkbox")
        .map((box) => box.parentElement?.textContent),
    ).toEqual(["Fire Cult", "Fire"]);
    expect(buttonNames("Cards held")).toEqual([]);
    fireEvent.click(within(discover).getByRole("checkbox", { name: "Fire" }));
    fireEvent.click(within(discover).getByRole("checkbox", { name: "Fire Cult" }));
    expect(choicesIn("Choice for Fire")).toEqual([
      "Health +1 Health",
      "Opportunity +1 Opportunity",
    ]);
    pressChoice("Choice for Fire", "Opportunity +1 Opportunity");
    fireEvent.click(within(discover).getByRole("button", { name: "Discover 2 techs, card 25" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({
        type: "discover",
        techs: ["Fire", "Fire Cult"],
        choices: { Fire: "Opportunity +1 Opportunity" },
      }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Discovering the techs.");
  });

  it("discovers techs of two cards together, from the button of either card", () => {
    const rooms = openWithView(
      viewWithTribes({
        cards: [4, 7, 9].map((card) => ({ card, discovered: [], mastered: [], chosen: {} })),
      }),
    );
    openDiscoveries();
    const held = within(screen.getByRole("list", { name: "Cards held" }));
    fireEvent.click(held.getByRole("checkbox", { name: "Mating Call" }));
    fireEvent.click(
      within(held.getByRole("list", { name: "Card 4 techs" })).getByRole("checkbox", {
        name: "Animal Matter",
      }),
    );
    expect(buttonNames("Cards held")).toEqual([
      "Discover 2 techs, card 4",
      "Discover 2 techs, card 7",
    ]);
    fireEvent.click(held.getByRole("button", { name: "Discover 2 techs, card 4" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "discover", techs: ["Mating Call", "Animal Matter"] }),
    ]);
    expect(buttonNames("Cards held")).toEqual([]);
  });

  it("discovers a single tech without choices", () => {
    const rooms = openWithView(
      viewWithTribes({
        cards: [
          { card: 7, discovered: ["Different Sounds", "Body Language"], mastered: [], chosen: {} },
        ],
      }),
    );
    openDiscoveries();
    fireEvent.click(screen.getByRole("checkbox", { name: "Mating Call" }));
    fireEvent.click(screen.getByRole("button", { name: "Discover 1 tech, card 7" }));
    const [sent] = rooms.room.sentMessages();
    expect(sent).toEqual(expect.objectContaining({ type: "discover", techs: ["Mating Call"] }));
    expect(sent).not.toHaveProperty("choices");
  });

  it("offers the mastering targets the view gives and sends the one chosen", () => {
    const rooms = openWithView(
      viewWithTribes({
        masterTargets: [
          { kind: "tech", tech: "Body Language" },
          { kind: "tech", tech: "Cooking Food" },
          { kind: "card", card: 4 },
          { kind: "age", age: 2 },
        ],
      }),
    );
    openDiscoveries();
    expect(buttonNames("Mastering")).toEqual([
      "Master Body Language",
      "Master Cooking Food",
      "Master card 4",
      "Master age 2",
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Master card 4" }));
    fireEvent.click(screen.getByRole("button", { name: "Master age 2" }));
    fireEvent.click(screen.getByRole("button", { name: "Master Body Language" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "master", target: { kind: "card", card: 4 } }),
      expect.objectContaining({ type: "master", target: { kind: "age", age: 2 } }),
      expect.objectContaining({ type: "master", target: { kind: "tech", tech: "Body Language" } }),
    ]);
    expect(screen.getByRole("status").textContent).toBe("Mastering.".repeat(3));
  });

  it("shows the techs' state with their pictures, the holding places, the complete cards and the mastered ages", () => {
    openWithView(
      viewWithTribes({
        age: 1,
        masteredAges: [1],
        holdingPlaces: 4,
        cards: [
          {
            card: 42,
            discovered: ["Cooking Food", "Roasting"],
            mastered: ["Cooking Food"],
            chosen: { "Cooking Food": "Health +1 Health" },
          },
        ],
        complete: [31, 14, 7].map((card) => ({
          card,
          discovered: [],
          mastered: [],
          chosen: {},
        })),
      }),
    );
    const board = screen.getByRole("region", { name: "Your board" });
    expect(within(board).getByLabelText("Points").textContent).toContain("Age1");
    expect(within(board).getByLabelText("Supplies and gains").textContent).toContain(
      "Holding places1 of 4 usedMastered ages1",
    );
    expect(within(board).queryByRole("list", { name: "Cards held" })).toBeNull();
    openDiscoveries();
    const window = screen.getByRole("dialog", { name: "Discoveries" });
    const held = within(window).getByRole("list", { name: "Card 42 techs" });
    const pictures = within(held).getAllByRole("button", { name: /^Picture of / });
    expect(
      pictures.map((picture) => [
        picture.getAttribute("aria-label"),
        within(picture).getByRole("presentation").getAttribute("src"),
      ]),
    ).toEqual([
      ["Picture of Fire Hardening", "/tech-pictures/small/fire-hardening.webp"],
      ["Picture of Roasting", "/tech-pictures/small/roasting.webp"],
      ["Picture of Cooking Food", "/tech-pictures/small/cooking-food.webp"],
    ]);
    expect(held.textContent).toBe(
      "Fire HardeningMaster: Skill +1 Skill" +
        "✓ RoastingIncrease Food limit by 3" +
        "✓ Cooking FoodMaster: choose one: Hunting +1 Food or Health +1 Health" +
        "chose Health +1 Health, mastered",
    );
    expect(within(held).getAllByLabelText("Discovered")).toHaveLength(2);
    expect(within(window).getAllByText("Free holding place")).toHaveLength(3);
    expect(
      within(window).getByRole("heading", { name: "Your cards · 1 of 4 holding places" }),
    ).toBeDefined();
    expect(within(window).getByRole("region", { name: "Complete cards · 3" }).textContent).toBe(
      "Complete cards · 3Cards 7, 14 (age 0) · 31 (age 2)",
    );
  });
});
