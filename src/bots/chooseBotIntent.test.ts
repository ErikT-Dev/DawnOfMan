import { describe, expect, it } from "vitest";
import { NO_LEARNINGS } from "../shared/NO_LEARNINGS";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexKey } from "../shared/HexKey";
import type { HexView } from "../shared/HexView";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { sampleCardsView } from "../shared/testing/sampleCardsView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import { chooseBotIntent } from "./chooseBotIntent";

const NO_RESOURCES = {
  Opportunity: 0,
  Skill: 0,
  Culture: 0,
  Morale: 0,
  Production: 0,
  Idea: 0,
  Birth: 0,
};

function hexAt(at: HexKey, forage: FaceUpHexView["forage"]): FaceUpHexView {
  const effects: Partial<Record<FaceUpHexView["forage"], FaceUpHexView["effect"]>> = {
    Food: { Food: 3 },
    Skill: { Skill: 1, Opportunity: -1 },
    Opportunity: { Opportunity: 1 },
  };
  return {
    kind: "face_up",
    at,
    hex: 2,
    land: "Meadows",
    forage,
    extra: "Mushrooms",
    effect: effects[forage] ?? {},
    exhaustedBy: null,
    isRecovered: false,
    eventSpots: [],
    needsPlentyChoice: false,
  };
}

function viewWith(
  hexes: ReadonlyArray<HexView>,
  own: TribeView,
  other: TribeView = sampleTribe(2, ["9,9"]),
): PlayerView {
  return {
    seat: 1,
    stateVersion: 1,
    round: 1,
    season: "summer",
    turn: 1,
    hexes,
    tribes: [own, other],
    ...sampleCardsView(),
    waitingChoice: null,
    own: { domesticationRange: 0, hexes: [], learnings: NO_LEARNINGS },
  };
}

function ownTribe(places: ReadonlyArray<HexKey>, overrides: Partial<TribeView>): TribeView {
  return sampleTribe(1, places, { resources: NO_RESOURCES, influence: 0, ...overrides });
}

function alwaysFirst(): number {
  return 0;
}

describe("chooseBotIntent", () => {
  it("forages Food first when its Food would not feed its units", () => {
    const view = viewWith(
      [hexAt("0,0", "Skill"), hexAt("1,0", "Food")],
      ownTribe(["0,0", "1,0"], { food: 1, resources: { ...NO_RESOURCES, Opportunity: 1 } }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "forage", at: "1,0" });
  });

  it("moves a unit one step along the shortest way to the Food it needs", () => {
    const view = viewWith(
      [hexAt("0,0", "Skill"), hexAt("1,0", "Opportunity"), hexAt("2,0", "Food")],
      ownTribe(["0,0"], { food: 0 }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "move", from: "0,0", to: "1,0" });
  });

  it("works toward Production while its cards wait for mastering", () => {
    const view = viewWith(
      [hexAt("0,0", "Food"), hexAt("1,0", "Opportunity")],
      ownTribe(["0,0", "1,0"], {
        food: 6,
        cards: [{ card: 4, discovered: [], mastered: [], chosen: {} }],
      }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "forage", at: "1,0" });
  });

  it("does not forage Birth when paying its Food would leave its units unfed", () => {
    const view = viewWith(
      [{ ...hexAt("0,0", "Birth"), effect: { Birth: 1, Food: -6, Health: -2 } }],
      ownTribe(["0,0"], { food: 6 }),
    );
    expect(chooseBotIntent(view, () => 0.5)).not.toEqual({ type: "forage", at: "0,0" });
  });

  it("moves toward land still face down when it knows no Food", () => {
    const view = viewWith(
      [hexAt("0,0", "Skill"), hexAt("1,0", "Opportunity"), { kind: "face_down", at: "2,0" }],
      ownTribe(["0,0"], { food: 0 }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "move", from: "0,0", to: "1,0" });
  });

  it("leaves a hex the events make Inhospitable", () => {
    const view = viewWith(
      [{ ...hexAt("0,0", "Food"), eventSpots: ["Inhospitable"] }, hexAt("1,0", "Food")],
      ownTribe(["0,0"], { food: 0 }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "move", from: "0,0", to: "1,0" });
  });

  it("masters a card before an age", () => {
    const view = viewWith(
      [],
      ownTribe([], {
        resources: { ...NO_RESOURCES, Production: 1 },
        masterTargets: [
          { kind: "age", age: 1 },
          { kind: "card", card: 8 },
        ],
      }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({
      type: "master",
      target: { kind: "card", card: 8 },
    });
  });

  it("takes the card of the row that needs the fewest masterings", () => {
    const view = { ...viewWith([], ownTribe([], { influence: 1 })), cardRow: [23, 31, 4] };
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "take_card", card: 4 });
  });

  it("discovers two techs of one card and chooses the option that needs no mastering", () => {
    const view = viewWith(
      [],
      ownTribe([], {
        resources: { ...NO_RESOURCES, Idea: 1 },
        cards: [{ card: 88, discovered: [], mastered: [], chosen: {} }],
      }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({
      type: "discover",
      techs: ["Collective Raising", "Different Skills"],
      choices: { "Collective Raising": "Birth +1 Food" },
    });
  });

  it("spends experience on Production when it can", () => {
    const view = viewWith([], ownTribe([], { experience: 3 }));
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "spend_experience", box: 3 });
  });

  it("adopts More resources when its resource pool is full", () => {
    const resources = { ...NO_RESOURCES, Opportunity: 3, Skill: 2, Idea: 1 };
    const view = viewWith([], ownTribe([], { influence: 1, resources }));
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({
      type: "adopt_tradition",
      tradition: "More resources",
    });
  });

  it("gives up a resource its Production does not need to forage one it does", () => {
    const view = viewWith(
      [{ ...hexAt("0,0", "Culture"), effect: { Culture: 1 } }],
      ownTribe(["0,0"], {
        food: 6,
        resources: { ...NO_RESOURCES, Opportunity: 2, Skill: 3, Birth: 1 },
        cards: [{ card: 4, discovered: [], mastered: [], chosen: {} }],
      }),
    );
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({
      type: "forage",
      at: "0,0",
      makeRoom: "Opportunity",
    });
  });

  it("plays as the random bot when a choice waits for it", () => {
    const view = {
      ...viewWith([], ownTribe(["0,0"], {})),
      waitingChoice: { kind: "lose_unit", by: 1 } as const,
    };
    expect(chooseBotIntent(view, alwaysFirst)).toEqual({ type: "lose_unit", at: "0,0" });
  });
});
