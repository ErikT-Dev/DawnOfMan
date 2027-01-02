import { describe, expect, it } from "vitest";
import { NO_OWN_VIEW } from "../shared/NO_OWN_VIEW";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { sampleCardsView } from "../shared/testing/sampleCardsView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { chooseRandomIntent } from "./chooseRandomIntent";

const RESOURCES = {
  Opportunity: 0,
  Skill: 0,
  Culture: 0,
  Morale: 0,
  Production: 0,
  Idea: 0,
  Birth: 0,
};

function viewWith(own: Partial<TribeView>, other: Partial<TribeView> = {}): PlayerView {
  return {
    seat: 1,
    stateVersion: 1,
    round: 1,
    season: "summer",
    turn: 1,
    takenBackCount: 0,
    hexes: [],
    tribes: [
      sampleTribe(1, [], { influence: 0, resources: RESOURCES, ...own }),
      sampleTribe(2, [], other),
    ],
    ...sampleCardsView(),
    waitingChoice: null,
    own: NO_OWN_VIEW,
  };
}

function randomOf(values: ReadonlyArray<number>): () => number {
  let index = 0;
  return () => {
    const value = values[index % values.length] ?? 0;
    index += 1;
    return value;
  };
}

const HELD_CARD = { card: 25, discovered: [], mastered: [], chosen: {} } as const;

describe("chooseRandomIntent with discovery cards", () => {
  it("takes a card from the row while it holds Influence and a free holding place", () => {
    expect(chooseRandomIntent(viewWith({ influence: 1 }), randomOf([0.5, 0, 0, 0.5]))).toEqual({
      type: "take_card",
      card: 7,
    });
  });

  it("takes no card while its holding places are full", () => {
    const full = viewWith({ influence: 1, holdingPlaces: 1, cards: [HELD_CARD] });
    expect(chooseRandomIntent(full, randomOf([0.5, 0, 0]))).toEqual({ type: "end_turn" });
  });

  it("steals a card when it can pay the price the view gives", () => {
    const view = viewWith(
      { influence: 4 },
      {
        cards: [HELD_CARD, { ...HELD_CARD, card: 9, discovered: ["Digging"] }],
      },
    );
    function stealing(influence: number): PlayerView {
      return {
        ...view,
        cardRow: [],
        own: { ...NO_OWN_VIEW, stealPrices: [{ card: 25, influence }] },
      };
    }
    expect(chooseRandomIntent(stealing(4), randomOf([0.5, 0, 0]))).toEqual({
      type: "steal_card",
      card: 25,
    });
    expect(chooseRandomIntent(stealing(5), randomOf([0.5, 0, 0])).type).not.toBe("steal_card");
  });

  it("discovers one tech of its held cards and makes the choice it offers", () => {
    const view = viewWith({ resources: { ...RESOURCES, Idea: 1 }, cards: [HELD_CARD] });
    expect(chooseRandomIntent(view, randomOf([0.5, 0, 0, 0.9, 0.9]))).toEqual({
      type: "discover",
      techs: ["Fire"],
      choices: { Fire: "Opportunity +1 Opportunity" },
    });
  });

  it("discovers the only tech left when just one is left", () => {
    const view = viewWith({
      resources: { ...RESOURCES, Idea: 1 },
      cards: [{ ...HELD_CARD, discovered: ["Fire Control", "Fire Cult"] }],
    });
    expect(chooseRandomIntent(view, randomOf([0.5, 0, 0, 0, 0]))).toEqual({
      type: "discover",
      techs: ["Fire"],
      choices: { Fire: "Health +1 Health" },
    });
  });

  it("masters each target the view offers", () => {
    const view = viewWith({
      resources: { ...RESOURCES, Production: 1 },
      age: 1,
      masterTargets: [
        { kind: "tech", tech: "Fire Control" },
        { kind: "tech", tech: "Eating Earth" },
        { kind: "card", card: 8 },
        { kind: "age", age: 1 },
      ],
      cards: [
        { ...HELD_CARD, discovered: ["Fire Control"] },
        {
          card: 9,
          discovered: ["Digging", "Tubers Eating", "Eating Earth"],
          mastered: [],
          chosen: {},
        },
        { card: 8, discovered: ["Group", "Sociality", "Parental Care"], mastered: [], chosen: {} },
      ],
    });
    const targets = [0, 0.4, 0.6, 0.9].map((pick) => {
      const intent = chooseRandomIntent(view, randomOf([0.5, 0, 0, pick]));
      return intent.type === "master" ? intent.target : intent;
    });
    expect(targets).toEqual([
      { kind: "tech", tech: "Fire Control" },
      { kind: "tech", tech: "Eating Earth" },
      { kind: "card", card: 8 },
      { kind: "age", age: 1 },
    ]);
  });

  it("uses its abilities, pays for a purchase and makes a later choice from the view", () => {
    const view: PlayerView = {
      ...viewWith({
        units: [{ kind: "Human", at: "0,0", movesUsed: 0, isTapped: false, isNew: false }],
        abilities: [
          { kind: "ability", tech: "Learning", text: "", choices: [], usesLeft: 1 },
          { kind: "tap", tech: "Wide Diet", text: "", unit: "Human" },
          { kind: "purchase", tech: "Barter", text: "", usesLeft: 1 },
          { kind: "later_choice", tech: "Gathering", text: "" },
          { kind: "draw", tech: "Lore", text: "", usesLeft: 0 },
        ],
      }),
      cardRow: [],
      gatheringOptions: ["Berries +1 Food"],
    };
    const intents = [0, 0.3, 0.6, 0.9].map((pick) =>
      chooseRandomIntent(view, randomOf([0.5, 0, 0, pick])),
    );
    expect(intents).toEqual([
      { type: "use_ability", tech: "Learning" },
      { type: "use_ability", tech: "Wide Diet", unit: "0,0" },
      { type: "pay", tech: "Barter" },
      { type: "choose_later", tech: "Gathering", choice: "Berries +1 Food" },
    ]);
  });
});
