import { act, fireEvent, screen, within } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { AbilityView } from "../shared/AbilityView";
import type { PlayerView } from "../shared/PlayerView";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import type { ReasonCode } from "../shared/ReasonCode";
import type { TribeView } from "../shared/TribeView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { deliverView } from "./testing/deliverView";
import { FakeGameRooms } from "./testing/FakeGameRooms";
import { openDiscoveries } from "./testing/openDiscoveries";
import { openGameScreen } from "./testing/openGameScreen";
import { pressButton } from "./testing/pressButton";

const FIRST_ACTION = v.parse(ACTION_ID_SCHEMA, "action-1");

const ABILITIES: ReadonlyArray<AbilityView> = [
  {
    kind: "ability",
    tech: "Horse Messenger",
    text: "Ability: -1 Action +1 Morale or +1 Opportunity (limit 1)",
    choices: ["Morale", "Opportunity"],
    usesLeft: 1,
  },
  {
    kind: "ability",
    tech: "Learning",
    text: "Ability: -1 Influence +1 Food (limit 1)",
    choices: [],
    usesLeft: 0,
  },
  { kind: "tap", tech: "Wide Diet", text: "Ability: tap [Human] +2 Food", unit: "Human" },
  {
    kind: "draw",
    tech: "Trading",
    text: "When no trade occurs you can draw a discovery card",
    usesLeft: 1,
  },
  {
    kind: "purchase",
    tech: "Culture Identity",
    text: "Pay: -4 Culture, increase Influence count by 1",
    usesLeft: 1,
  },
  {
    kind: "later_choice",
    tech: "Gathering",
    text: "Choose a food type bonus another player has for you too",
  },
];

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

function buttonNames(listName: string): ReadonlyArray<string> {
  return within(screen.getByRole("list", { name: listName }))
    .queryAllByRole("button")
    .map((button) => button.textContent);
}

function rejectedText(rooms: FakeGameRooms, reason: ReasonCode): string {
  act(() => {
    rooms.room.deliver({
      type: "rejected",
      protocolVersion: PROTOCOL_VERSION,
      actionId: FIRST_ACTION,
      reason,
    });
  });
  const text = screen.getByRole("alert").textContent;
  fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
  return text;
}

function choose(name: string, value: string): void {
  fireEvent.change(screen.getByRole("combobox", { name }), { target: { value } });
}

describe("GameScreen abilities, payments and later choices", () => {
  it("offers each ability with uses left, purchase and later choice, and sends its intent", () => {
    const rooms = openWithView({
      ...viewWithTribes({ abilities: ABILITIES }),
      gatheringOptions: ["Berry Eating"],
    });
    expect(buttonNames("Abilities")).toEqual([
      "Use Horse Messenger",
      "Use Wide Diet",
      "Use Trading",
      "Pay for Culture Identity",
      "Choose for Gathering",
    ]);
    expect(screen.getByRole("list", { name: "Abilities" }).textContent).toContain(
      "Wide Diet: Ability: tap Human +2 Food",
    );
    choose("Choice for Horse Messenger", "Opportunity");
    choose("Give up when an ability fills the pool", "Culture");
    for (const name of buttonNames("Abilities")) {
      fireEvent.click(screen.getByRole("button", { name }));
      if (name === "Use Wide Diet") {
        pressButton("Use this: Human in Forest");
        pressButton("Use: Human in Forest");
      }
    }
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({
        type: "use_ability",
        tech: "Horse Messenger",
        choice: "Opportunity",
        makeRoom: "Culture",
      }),
      expect.objectContaining({
        type: "use_ability",
        tech: "Wide Diet",
        unit: "0,0",
        makeRoom: "Culture",
      }),
      expect.objectContaining({ type: "use_ability", tech: "Trading", makeRoom: "Culture" }),
      expect.objectContaining({ type: "pay", tech: "Culture Identity" }),
      expect.objectContaining({ type: "choose_later", tech: "Gathering", choice: "Berry Eating" }),
    ]);
    expect(screen.getByRole("status").textContent).toBe(
      "Using the ability.".repeat(3) + "Paying for the tech." + "Making the choice.",
    );
  });

  it("explains in words a refused ability, purchase, later choice, draw, tap and trade reward", () => {
    const rooms = openWithView(viewWithTribes({ abilities: ABILITIES }));
    fireEvent.click(screen.getByRole("button", { name: "Use Trading" }));
    const usedUp = rejectedText(rooms, "limit_reached");
    for (const cause of [
      "an ability is used only as often each turn as its tech says",
      "a purchase is paid for once",
      "Gathering's later choice is made once",
      "each draw tech draws one card a turn, and not once the tribe has traded this turn",
      "not once it has drawn a card this turn",
    ]) {
      expect(usedUp).toContain(cause);
    }
    const notOpen = rejectedText(rooms, "invalid_choice");
    for (const cause of [
      "whose ability, purchase or Gathering is in effect",
      "with one of its printed gains when it offers a choice",
      "a tap ability taps a unit of the kind its tech names",
      "Gathering copies one of the techs it offers",
      "for resources your tribe's techs give in trade, each once",
    ]) {
      expect(notOpen).toContain(cause);
    }
  });

  it("offers no tap without an untapped unit of its kind, no later choice without options", () => {
    openWithView(
      viewWithTribes({
        abilities: ABILITIES.filter(({ kind }) => kind === "tap" || kind === "later_choice"),
        units: [{ kind: "Human", at: "0,0", movesUsed: 0, isTapped: true, isNew: false }],
      }),
    );
    expect(screen.queryByRole("list", { name: "Abilities" })).toBeNull();
  });

  it("offers no ability in another player's turn", () => {
    openWithView({ ...viewWithTribes({ abilities: ABILITIES }), turn: 2 });
    expect(screen.queryByRole("list", { name: "Abilities" })).toBeNull();
  });

  it("takes and steals a card giving up the resource chosen when the bonus fills the pool", () => {
    const view = viewWithTribes(
      {},
      { cards: [{ card: 7, discovered: [], mastered: [], chosen: {} }] },
    );
    const rooms = openWithView({
      ...view,
      own: { ...view.own, stealPrices: [{ card: 7, influence: 3 }] },
    });
    openDiscoveries();
    choose("Give up when a card's bonus fills the pool", "Opportunity");
    fireEvent.click(screen.getByRole("button", { name: "Take · -1 Influence, card 4" }));
    fireEvent.click(screen.getByRole("button", { name: "Bob's board" }));
    choose("Give up when a stolen card's bonus fills the pool", "Production");
    fireEvent.click(screen.getByRole("button", { name: "Steal: 3 Influence, card 7" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({ type: "take_card", card: 4, makeRoom: "Opportunity" }),
      expect.objectContaining({ type: "steal_card", card: 7, makeRoom: "Production" }),
    ]);
  });

  it("discovers Gathering with the tech chosen from the options the view gives", () => {
    const rooms = openWithView({
      ...viewWithTribes({ cards: [{ card: 16, discovered: [], mastered: [], chosen: {} }] }),
      gatheringOptions: ["Berry Eating", "Root Eating"],
    });
    openDiscoveries();
    const discover = screen.getByRole("list", { name: "Cards held" });
    fireEvent.click(within(discover).getByRole("checkbox", { name: "Gathering" }));
    fireEvent.click(within(discover).getByRole("checkbox", { name: "Container" }));
    const choice = within(discover).getByRole("combobox", { name: "Choice for Gathering" });
    expect(
      within(choice)
        .getAllByRole("option")
        .map((option) => option.textContent),
    ).toEqual(["Berry Eating", "Root Eating"]);
    fireEvent.change(choice, { target: { value: "Root Eating" } });
    fireEvent.click(within(discover).getByRole("button", { name: "Discover 2 techs, card 16" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({
        type: "discover",
        techs: ["Gathering", "Container"],
        choices: { Gathering: "Root Eating" },
      }),
    ]);
  });

  it("discovers Gathering without a choice when no other tribe has a food type bonus", () => {
    const rooms = openWithView(
      viewWithTribes({ cards: [{ card: 16, discovered: [], mastered: [], chosen: {} }] }),
    );
    openDiscoveries();
    fireEvent.click(screen.getByRole("checkbox", { name: "Gathering" }));
    expect(screen.queryByRole("combobox", { name: "Choice for Gathering" })).toBeNull();
    fireEvent.click(screen.getByRole("checkbox", { name: "Container" }));
    fireEvent.click(screen.getByRole("button", { name: "Discover 2 techs, card 16" }));
    expect(rooms.room.sentMessages()[0]).not.toHaveProperty("choices");
  });

  it("trades taking the tech rewards ticked and giving up the resource chosen", () => {
    const rooms = openWithView(viewWithTribes({ tradeResources: ["Skill", "Culture"] }));
    fireEvent.click(
      within(screen.getByRole("list", { name: "Your units" })).getByRole("button", {
        name: "Human on Hex 2, Forest",
      }),
    );
    const rewards = screen.getByRole("group", { name: "Trade rewards to take" });
    expect(
      within(rewards)
        .getAllByRole("checkbox")
        .map((box) => box.parentElement?.textContent),
    ).toEqual(["Take Skill", "Take Culture"]);
    fireEvent.click(within(rewards).getByRole("checkbox", { name: "Take Culture" }));
    choose("Give up when foraging fills the pool", "Opportunity");
    fireEvent.click(screen.getByRole("button", { name: "Trade with Bob for Food" }));
    expect(rooms.room.sentMessages()).toEqual([
      expect.objectContaining({
        type: "trade",
        with: 2,
        gain: "Food",
        resources: ["Culture"],
        makeRoom: "Opportunity",
      }),
    ]);
  });
});
