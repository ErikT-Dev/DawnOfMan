import { describe, expect, it } from "vitest";
import { NO_LEARNINGS } from "../shared/NO_LEARNINGS";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { chooseRandomIntent } from "./chooseRandomIntent";
import { sampleCardsView } from "../shared/testing/sampleCardsView";
import { sampleTribe } from "../shared/testing/sampleTribe";

const FIRST_HEX: FaceUpHexView = {
  kind: "face_up",
  at: "0,0",
  hex: 2,
  land: "Meadows",
  forage: "Food",
  extra: "Mushrooms",
  effect: { Food: 3 },
  exhaustedBy: null,
  isRecovered: false,
  eventSpots: [],
  needsPlentyChoice: false,
};

const VIEW: PlayerView = {
  seat: 1,
  stateVersion: 1,
  round: 1,
  season: "summer",
  turn: 1,
  hexes: [
    {
      kind: "face_up",
      at: "0,0",
      hex: 2,
      land: "Meadows",
      forage: "Food",
      extra: "Mushrooms",
      effect: { Food: 3 },
      exhaustedBy: null,
      isRecovered: false,
      eventSpots: [],
      needsPlentyChoice: false,
    },
    {
      kind: "face_up",
      at: "1,0",
      hex: 3,
      land: "Forest",
      forage: "Skill",
      extra: "Nuts",
      effect: { Skill: 1 },
      exhaustedBy: null,
      isRecovered: false,
      eventSpots: [],
      needsPlentyChoice: false,
    },
    {
      kind: "face_up",
      at: "5,5",
      hex: 4,
      land: "Taiga",
      forage: "Food",
      extra: "Berries",
      effect: { Food: 3 },
      exhaustedBy: null,
      isRecovered: false,
      eventSpots: [],
      needsPlentyChoice: false,
    },
  ],
  tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["5,5"])],
  ...sampleCardsView(),
  waitingChoice: null,
  own: { domesticationRange: 0, hexes: [], learnings: NO_LEARNINGS },
};

function randomOf(values: ReadonlyArray<number>): () => number {
  let index = 0;
  return () => {
    const value = values[index % values.length] ?? 0;
    index += 1;
    return value;
  };
}

function withFirstTribe(view: PlayerView, overrides: Partial<TribeView>): PlayerView {
  return {
    ...view,
    tribes: view.tribes.map((tribe) => (tribe.seat === 1 ? { ...tribe, ...overrides } : tribe)),
  };
}

function withHexAt(view: PlayerView, at: HexKey, overrides: Partial<FaceUpHexView>): PlayerView {
  return {
    ...view,
    hexes: view.hexes.map((hex) =>
      hex.at === at && hex.kind === "face_up" ? { ...hex, ...overrides } : hex,
    ),
  };
}

const SAMPLE_RESOURCES = sampleTribe(1, []).resources;

const NEIGHBOURS: PlayerView = {
  ...VIEW,
  tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["1,0"])],
};

const WARRIOR_NEXT_TO_HUMAN = withFirstTribe(NEIGHBOURS, {
  units: [{ kind: "Warrior", at: "0,0", movesUsed: 0, isTapped: false, isNew: false }],
  strengthInEffect: 1,
  resources: { ...SAMPLE_RESOURCES, Opportunity: 1, Skill: 1, Morale: 1 },
});

const PAIR = { ...VIEW, tribes: [sampleTribe(1, ["0,0", "1,0"]), sampleTribe(2, ["5,5"])] };

describe("chooseRandomIntent with units that can act", () => {
  it("hunts or forages for Food first when its Food is short", () => {
    const hungry = withFirstTribe(VIEW, { food: 1 });
    expect(chooseRandomIntent(hungry, randomOf([0.5, 0.9, 0.5, 0]))).toEqual({
      type: "hunt",
      at: "0,0",
    });
    expect(chooseRandomIntent(hungry, randomOf([0.5, 0.9, 0.5, 0.9]))).toEqual({
      type: "forage",
      at: "0,0",
    });
  });

  it("attacks a weaker unit next to its Warrior", () => {
    expect(chooseRandomIntent(WARRIOR_NEXT_TO_HUMAN, randomOf([0.5, 0.9, 0.5, 0]))).toEqual({
      type: "attack",
      from: "0,0",
      to: "1,0",
    });
  });

  it("does not attack a unit as strong as its own", () => {
    const even = withFirstTribe(WARRIOR_NEXT_TO_HUMAN, { strengthInEffect: 0 });
    expect(chooseRandomIntent(even, randomOf([0.5, 0.9, 0.5, 0]))).toEqual({
      type: "hunt",
      at: "0,0",
    });
  });

  it("trades with a tribe whose Human stands next to one of its own", () => {
    const traders = withFirstTribe(NEIGHBOURS, { unlocked: ["trade"] });
    expect(chooseRandomIntent(traders, randomOf([0.5, 0.9, 0.5, 0]))).toEqual({
      type: "trade",
      with: 2,
      gain: "Food",
    });
  });

  it("takes some of its trade techs' rewards, no more than its Influence pays for", () => {
    const traders = withFirstTribe(NEIGHBOURS, {
      unlocked: ["trade"],
      tradeResources: ["Skill", "Culture", "Morale"],
    });
    expect(chooseRandomIntent(traders, randomOf([0.5, 0.9, 0, 0, 0.9, 0.5, 0]))).toEqual({
      type: "trade",
      with: 2,
      gain: "Food",
      resources: ["Skill"],
    });
  });

  it("forages a hex it can pay for, giving up its most held resource when the pool is full", () => {
    const full: PlayerView = {
      ...VIEW,
      tribes: [sampleTribe(1, ["1,0"], { resourceLimit: 4 }), sampleTribe(2, ["5,5"])],
    };
    expect(chooseRandomIntent(full, randomOf([0.5, 0.9, 0.5, 0]))).toEqual({
      type: "forage",
      at: "1,0",
      makeRoom: "Culture",
    });
  });

  it("keeps its Health instead of foraging a hex that costs too much of it", () => {
    const costly = withHexAt(
      { ...VIEW, tribes: [sampleTribe(1, ["1,0"], { health: 5 }), sampleTribe(2, ["5,5"])] },
      "1,0",
      { effect: { Birth: 1, Health: -2 } },
    );
    expect(chooseRandomIntent(costly, randomOf([0.5, 0.9, 0.5, 0]))).toEqual({
      type: "move",
      from: "1,0",
      to: "0,0",
    });
  });

  it("trains a Human into a Warrior when it can pay and keeps the unit limits", () => {
    const trainers = withFirstTribe(PAIR, {
      unlocked: ["Warrior"],
      resources: {
        Opportunity: 0,
        Skill: 0,
        Culture: 0,
        Morale: 3,
        Production: 1,
        Idea: 0,
        Birth: 1,
      },
    });
    expect(chooseRandomIntent(trainers, randomOf([0.5, 0.9, 0.9, 0]))).toEqual({
      type: "train",
      at: "0,0",
    });
  });

  it("creates a Human next to two of its Humans when it holds Birth", () => {
    const roomy: PlayerView = {
      ...withFirstTribe(PAIR, { resources: { ...SAMPLE_RESOURCES, Birth: 1 } }),
      hexes: [...VIEW.hexes, { ...FIRST_HEX, at: "-1,0" }],
    };
    expect(chooseRandomIntent(roomy, randomOf([0.5, 0.9, 0.99, 0]))).toEqual({
      type: "create",
      parents: ["0,0", "1,0"],
      at: "-1,0",
    });
  });

  it("exhausts a connected hex while it holds a counter and the Opportunity", () => {
    const exhausting = withFirstTribe(VIEW, {
      unlocked: ["hex exhaustion"],
      resources: { ...SAMPLE_RESOURCES, Opportunity: 2 },
    });
    expect(chooseRandomIntent(exhausting, randomOf([0.5, 0.9, 0.99, 0.6]))).toEqual({
      type: "exhaust",
      at: "1,0",
    });
  });

  it("recovers a connected hex that holds a counter", () => {
    const recovering = withHexAt(withFirstTribe(VIEW, { unlocked: ["hex recovery"] }), "1,0", {
      exhaustedBy: 2,
    });
    expect(chooseRandomIntent(recovering, randomOf([0.5, 0.9, 0.99, 0]))).toEqual({
      type: "recover",
      at: "1,0",
    });
  });
});
