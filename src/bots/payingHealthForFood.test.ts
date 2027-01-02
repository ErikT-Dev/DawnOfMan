import { describe, expect, it } from "vitest";
import { NO_OWN_VIEW } from "../shared/NO_OWN_VIEW";
import type { FaceUpHexView } from "../shared/FaceUpHexView";
import type { PlayerView } from "../shared/PlayerView";
import { sampleCardsView } from "../shared/testing/sampleCardsView";
import { sampleTribe } from "../shared/testing/sampleTribe";
import type { TribeView } from "../shared/TribeView";
import { forageIntents } from "./forageIntents";
import { scoutIntents } from "./scoutIntents";
import { traditionIntents } from "./traditionIntents";

const BIRTH_HEX: FaceUpHexView = {
  kind: "face_up",
  at: "0,0",
  hex: 11,
  land: "Meadows",
  forage: "Birth",
  extra: "Waterbody",
  effect: { Birth: 1, Food: -6, Health: -2 },
  exhaustedBy: null,
  isRecovered: false,
  eventSpot: null,
  needsPlentyChoice: false,
};

function viewOf(tribe: TribeView): PlayerView {
  return {
    seat: 1,
    stateVersion: 1,
    round: 1,
    season: "summer",
    turn: 1,
    takenBackCount: 0,
    hexes: [BIRTH_HEX, { kind: "face_down", at: "1,0" }],
    tribes: [tribe, sampleTribe(2, ["9,9"])],
    ...sampleCardsView(),
    waitingChoice: null,
    own: NO_OWN_VIEW,
  };
}

function tribeWith(overrides: Partial<TribeView>): TribeView {
  return sampleTribe(1, ["0,0"], { action: 2, influence: 2, ...overrides });
}

function scoutsWith(overrides: Partial<TribeView>): number {
  const tribe = tribeWith(overrides);
  return scoutIntents(viewOf(tribe), tribe).length;
}

function foragesWith(overrides: Partial<TribeView>): number {
  const tribe = tribeWith(overrides);
  return forageIntents(viewOf(tribe), tribe).length;
}

describe("bots paying Health for missing Food", () => {
  it("scout without Food while enough Health is left", () => {
    expect([
      scoutsWith({ food: 1, health: 1 }),
      scoutsWith({ food: 0, health: 5 }),
      scoutsWith({ food: 0, health: 4 }),
    ]).toEqual([1, 1, 0]);
  });

  it("receive spirit guidance 4 with the Health for the missing Food", () => {
    const guidance4 = { type: "receive_spirit_guidance", number: 4 };
    expect(traditionIntents(tribeWith({ food: 5, health: 8 }))).toContainEqual(guidance4);
    expect(traditionIntents(tribeWith({ food: 4, health: 8 }))).not.toContainEqual(guidance4);
  });

  it("forage Birth only when Health is left for feeding the units too", () => {
    expect([
      foragesWith({ food: 6, health: 9 }),
      foragesWith({ food: 5, health: 10 }),
      foragesWith({ food: 6, health: 8 }),
    ]).toEqual([1, 1, 0]);
  });
});
