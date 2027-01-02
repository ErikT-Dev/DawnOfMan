import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { NO_OWN_VIEW } from "../shared/NO_OWN_VIEW";
import type { PlayerView } from "../shared/PlayerView";
import type { ScoutingView } from "../shared/ScoutingView";
import { chooseRandomIntent } from "./chooseRandomIntent";
import { sampleCardsView } from "../shared/testing/sampleCardsView";
import { sampleTribe } from "../shared/testing/sampleTribe";

const VIEW: PlayerView = {
  seat: 1,
  stateVersion: 1,
  round: 1,
  season: "summer",
  turn: 1,
  takenBackCount: 0,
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
      eventSpot: null,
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
      eventSpot: null,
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
      eventSpot: null,
      needsPlentyChoice: false,
    },
  ],
  tribes: [sampleTribe(1, ["0,0"]), sampleTribe(2, ["5,5"])],
  ...sampleCardsView(),
  waitingChoice: null,
  own: NO_OWN_VIEW,
};

const UNEXPLORED: PlayerView = {
  ...VIEW,
  hexes: VIEW.hexes.map((hex) => (hex.at === "1,0" ? { kind: "face_down", at: hex.at } : hex)),
};

function scoutingFrom(unit: HexKey, scouting: Partial<ScoutingView>): PlayerView {
  return {
    ...VIEW,
    own: {
      ...NO_OWN_VIEW,
      scouting: { unit, opened: [], canUncover: [], canEnter: [], cannotEnter: [], ...scouting },
    },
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

describe("chooseRandomIntent", () => {
  it("moves a unit toward the nearest unit of another tribe", () => {
    expect(chooseRandomIntent(VIEW, randomOf([0.5, 0.9, 0.5, 0]))).toEqual({
      type: "move",
      from: "0,0",
      to: "1,0",
    });
  });

  it("chooses one of its own units to lose when that choice waits for it", () => {
    const losing: PlayerView = {
      ...VIEW,
      tribes: [sampleTribe(1, ["0,0", "1,0"]), sampleTribe(2, ["5,5"])],
      waitingChoice: { kind: "lose_unit", by: 1 },
    };
    expect(chooseRandomIntent(losing, randomOf([0.9]))).toEqual({ type: "lose_unit", at: "1,0" });
  });

  it("escapes along one of the offered paths when its escape choice waits", () => {
    const escaping: PlayerView = {
      ...VIEW,
      waitingChoice: {
        kind: "escape",
        by: 1,
        at: "0,0",
        paths: [
          ["1,0", "2,0"],
          ["0,1", "0,2"],
        ],
      },
    };
    expect(chooseRandomIntent(escaping, randomOf([0.9]))).toEqual({
      type: "escape",
      path: ["0,1", "0,2"],
    });
  });

  it("sometimes ends the turn while a unit could still act", () => {
    expect(chooseRandomIntent(VIEW, randomOf([0.05, 0.9]))).toEqual({ type: "end_turn" });
  });

  it("ends the turn when its units have nothing left to do", () => {
    const done: PlayerView = {
      ...VIEW,
      tribes: [
        sampleTribe(1, ["0,0"], {
          units: [{ kind: "Human", at: "0,0", movesUsed: 1, isTapped: true, isNew: false }],
        }),
        sampleTribe(2, ["5,5"]),
      ],
    };
    expect(chooseRandomIntent(done, randomOf([0.5, 0.5]))).toEqual({ type: "end_turn" });
  });

  it("starts a scouting from a unit next to a face-down hex", () => {
    expect(chooseRandomIntent(UNEXPLORED, randomOf([0.5, 0.9, 0.75, 0]))).toEqual({
      type: "start_scouting",
      unit: "0,0",
      at: "1,0",
    });
  });

  it("turns up another hex while its scouting can still open one", () => {
    const halfway = scoutingFrom("0,0", { opened: ["0,1"], canUncover: ["1,0"] });
    expect(chooseRandomIntent(halfway, randomOf([0.05]))).toEqual({ type: "uncover", at: "1,0" });
  });

  it("ends a scouting on an opened hex with food when its own hex gives none", () => {
    const opened: ReadonlyArray<HexKey> = ["0,0", "5,5"];
    const last = scoutingFrom("1,0", { opened, canEnter: opened });
    expect(chooseRandomIntent(last, randomOf([0.9]))).toEqual({
      type: "finish_scouting",
      moveTo: "5,5",
    });
  });

  it("ends a scouting where the unit stands when its hex gives food or it can enter none", () => {
    const fed = scoutingFrom("0,0", { opened: ["1,0"], canEnter: ["1,0"] });
    const stuck = scoutingFrom("1,0", { opened: ["0,0"] });
    expect([fed, stuck].map((view) => chooseRandomIntent(view, randomOf([0.05])))).toEqual([
      { type: "finish_scouting" },
      { type: "finish_scouting" },
    ]);
  });

  it("gives up one of its held resources when a gain waits for room in its pool", () => {
    const waiting: PlayerView = {
      ...VIEW,
      waitingChoice: { kind: "make_room", by: 1, resource: "Idea" },
    };
    expect(chooseRandomIntent(waiting, randomOf([0.4]))).toEqual({
      type: "make_room",
      makeRoom: "Culture",
    });
  });

  it("sometimes lets a gain go when it waits for room in its pool", () => {
    const waiting: PlayerView = {
      ...VIEW,
      waitingChoice: { kind: "make_room", by: 1, resource: "Idea" },
    };
    expect(chooseRandomIntent(waiting, randomOf([0.9]))).toEqual({ type: "make_room" });
  });

  it("plays on when the waiting choice belongs to another player", () => {
    const waiting: PlayerView = { ...VIEW, waitingChoice: { kind: "lose_unit", by: 2 } };
    expect(chooseRandomIntent(waiting, randomOf([0.05, 0.9]))).toEqual({ type: "end_turn" });
  });

  it("turns Influence into craft before it ends the turn", () => {
    expect(chooseRandomIntent(VIEW, randomOf([0, 0.1, 0, 0]))).toEqual({
      type: "influence_to_craft",
    });
  });

  it("spends experience on an unmarked box it can pay for", () => {
    const experienced = {
      ...VIEW,
      tribes: [sampleTribe(1, ["0,0"], { influence: 0, experience: 4, markedBoxes: [1] })],
    };
    expect(chooseRandomIntent(experienced, randomOf([0, 0.1, 0, 0]))).toEqual({
      type: "spend_experience",
      box: 3,
    });
  });

  it("gives up a held resource for a box's gain when its pool is full", () => {
    const full = {
      ...VIEW,
      tribes: [sampleTribe(1, ["0,0"], { influence: 0, experience: 1, resourceLimit: 4 })],
    };
    expect(chooseRandomIntent(full, randomOf([0, 0.1, 0, 0, 0]))).toEqual({
      type: "spend_experience",
      box: 1,
      makeRoom: "Opportunity",
    });
  });

  it("clears its marked boxes when it holds enough experience", () => {
    const marked = {
      ...VIEW,
      tribes: [sampleTribe(1, ["0,0"], { influence: 0, experience: 6, markedBoxes: [1, 3, 5] })],
    };
    expect(chooseRandomIntent(marked, randomOf([0, 0.1, 0, 0.9]))).toEqual({
      type: "clear_marks",
    });
  });

  it("ends the turn when nothing on its board can be spent", () => {
    const spent = {
      ...VIEW,
      tribes: [sampleTribe(1, ["0,0"], { influence: 0, experience: 0 })],
    };
    expect(chooseRandomIntent(spent, randomOf([0, 0.1, 0, 0]))).toEqual({ type: "end_turn" });
  });
});
