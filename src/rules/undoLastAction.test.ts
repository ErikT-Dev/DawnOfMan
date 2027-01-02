import { describe, expect, it } from "vitest";
import type { GameIntent } from "../shared/GameIntent";
import type { HeldCard } from "../shared/HeldCard";
import type { Seat } from "../shared/Seat";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameAction } from "./GameAction";
import type { GameState } from "./GameState";
import type { GivenHex } from "./GivenHex";
import type { GivenTribe } from "./GivenTribe";
import { seatTribeOf } from "./seatTribeOf";
import { viewFor } from "./viewFor";

const SECOND = 1000;

const MAP: ReadonlyArray<GivenHex> = [
  { at: "0,0", hex: 2 },
  { at: "1,0", hex: 12 },
  { at: "2,0", hex: 26 },
  { at: "-1,0", hex: 16 },
  { at: "-1,1", hex: 15, faceDown: true },
  { at: "6,0", hex: 23 },
  { at: "8,0", hex: 61 },
];

const HUMANS = [{ at: "0,0" }, { at: "1,0" }] as const;

const PLENTY = { Production: 1, Opportunity: 2, Culture: 4 };

function held(card: number, discovered: ReadonlyArray<string>): HeldCard {
  return { card, discovered, mastered: [], chosen: {} };
}

function stateWith(first: GivenTribe = {}, second: GivenTribe = {}): GameState {
  return createStateFromGiven({
    players: 3,
    hexes: MAP,
    tribes: {
      1: { units: HUMANS, ...first },
      2: { units: [{ at: "6,0" }], ...second },
      3: { units: [{ at: "8,0" }] },
    },
  });
}

function applied(state: GameState, action: GameAction): GameState {
  const result = apply(state, action);
  if (!result.ok) {
    throw new Error(`${action.type} was rejected with ${result.error}`);
  }
  return result.value;
}

function doing(state: GameState, intent: GameIntent, receivedAt = 0): GameState {
  return applied(state, { ...intent, by: 1, receivedAt });
}

function undoing(state: GameState, by: Seat = 1): GameState | string {
  const result = apply(state, { type: "undo", by, receivedAt: 0 });
  return result.ok ? result.value : result.error;
}

function takenBackOnce(state: GameState): GameState {
  return { ...state, undoRecord: { steps: [], stopReason: null, takenBackCount: 1 } };
}

const TAKEN_BACK: ReadonlyArray<{
  readonly name: string;
  readonly tribe: GivenTribe;
  readonly intent: GameIntent;
  readonly other?: GivenTribe;
}> = [
  {
    name: "a build",
    tribe: { unlocked: ["settlement"], influence: 2, resources: PLENTY },
    intent: { type: "build", at: "0,0", helper: "1,0" },
  },
  {
    name: "an upgrade",
    tribe: {
      unlocked: ["settlement", "village"],
      influence: 2,
      resources: { Production: 1, Culture: 4 },
      settlements: [{ level: "settlement", at: "0,0" }],
    },
    intent: { type: "upgrade", at: "0,0", helper: "1,0" },
  },
  {
    name: "a domestication",
    tribe: { units: [{ at: "2,0" }, { at: "1,0" }], unlocked: ["domestication"], resources: PLENTY },
    intent: { type: "domesticate", kind: "animals", unit: "2,0", at: "2,0" },
  },
  {
    name: "an adopted tradition",
    tribe: { resources: PLENTY },
    intent: { type: "adopt_tradition", tradition: "Choose home terrain", at: "0,0" },
  },
  {
    name: "a mastered card that raises the age",
    tribe: { action: 2, cards: [held(17, ["Planning", "Reasoning", "Counting"])] },
    intent: { type: "master", target: { kind: "card", card: 17 } },
  },
  {
    name: "a paid discovery",
    tribe: { resources: { Birth: 2 }, cards: [held(90, ["Plant Breeding"])] },
    intent: { type: "pay", tech: "Plant Breeding" },
  },
  {
    name: "a later choice",
    tribe: { cards: [held(16, ["Gathering"])] },
    intent: { type: "choose_later", tech: "Gathering", choice: "Berry Eating" },
    other: { cards: [held(5, ["Berry Eating"])] },
  },
  {
    name: "a trained Warrior",
    tribe: { unlocked: ["Warrior"], resources: { Production: 2, Birth: 1, Morale: 3 } },
    intent: { type: "train", at: "0,0" },
  },
];

describe("taking an action back", () => {
  it.each(TAKEN_BACK)("puts everything back as it was before $name", ({ tribe, intent, other }) => {
    const state = stateWith(tribe, other);
    const done = doing(state, intent);
    expect(seatTribeOf(done, 1)).not.toEqual(seatTribeOf(state, 1));
    expect(undoing(done)).toEqual(takenBackOnce(state));
  });

  it("takes the actions back one by one, the latest first", () => {
    const state = stateWith();
    const moved = doing(state, { type: "move", from: "1,0", to: "2,0" });
    const foraged = doing(moved, { type: "forage", at: "0,0" });
    const once = undoing(foraged);
    expect(once).toEqual({ ...moved, undoRecord: { ...moved.undoRecord, takenBackCount: 1 } });
    expect(typeof once === "string" ? once : undoing(once)).toEqual({
      ...state,
      undoRecord: { ...state.undoRecord, takenBackCount: 2 },
    });
  });

  it("lowers the age again when the card that raised it is taken back", () => {
    const state = stateWith({ action: 2, cards: [held(17, ["Planning", "Reasoning", "Counting"])] });
    const mastered = doing(state, { type: "master", target: { kind: "card", card: 17 } });
    expect(seatTribeOf(mastered, 1).age).toBe(1);
    expect(undoing(mastered)).toMatchObject({ tribes: [{ age: 0, complete: [] }, {}, {}] });
  });

  it("gives back no time of the clock or the time bank", () => {
    const foraged = doing(stateWith(), { type: "forage", at: "0,0" }, 10 * SECOND);
    const charged = {
      ...foraged,
      turnClock: { usedMs: 5 * SECOND, runningSince: 20 * SECOND },
      tribes: foraged.tribes.map((tribe) => ({ ...tribe, timeBankMs: 7 * SECOND })),
    };
    const undone = undoing(charged);
    expect(undone).toMatchObject({ turnClock: charged.turnClock, tribes: [{ food: 3, timeBankMs: 7 * SECOND }, {}, {}] });
  });

  it("gives a unit created after an Undo the number of the one taken back", () => {
    const state = stateWith({ resources: { Production: 1, Birth: 2 } });
    const create = { type: "create", parents: ["0,0", "1,0"], at: "2,0" } as const;
    const undone = undoing(doing(state, create));
    const again = typeof undone === "string" ? state : doing(undone, create);
    expect(seatTribeOf(again, 1)).toEqual(seatTribeOf(doing(state, create), 1));
  });

  it("takes back a choice made within an action together with the action", () => {
    const state = stateWith({ resources: { Skill: 6 } });
    const waiting: GameState = {
      ...doing(state, { type: "forage", at: "0,0" }),
      waitingChoice: { kind: "make_room", by: 1, resource: "Idea" },
    };
    expect(undoing(waiting)).toBe("choice_waiting");
    const answered = doing(waiting, { type: "make_room", makeRoom: "Skill" });
    expect(seatTribeOf(answered, 1).resources).toMatchObject({ Skill: 5, Idea: 1 });
    expect(undoing(answered)).toEqual(takenBackOnce(state));
  });

  it("does not take back a choice made in the morning", () => {
    const morning: GameState = {
      ...stateWith({ resources: { Skill: 6 } }),
      waitingChoice: { kind: "make_room", by: 1, resource: "Idea" },
    };
    expect(undoing(doing(morning, { type: "make_room", makeRoom: "Skill" }))).toBe("nothing_to_undo");
  });

  it("keeps saying that something was revealed once a scouting is finished", () => {
    const scouting = doing(stateWith(), { type: "start_scouting", unit: "0,0", at: "-1,1" });
    expect(undoing(scouting)).toBe("choice_waiting");
    expect(undoing(doing(scouting, { type: "finish_scouting" }))).toBe("undo_revealed");
  });
});

describe("another player who leaves", () => {
  function leftBy(seat: 2 | 3, state: GameState): GameState {
    return applied(state, { type: "leave_match", by: seat, seats: [seat], receivedAt: 0 });
  }

  it("makes what was done before stay, and what is done after can be taken back", () => {
    const left = leftBy(3, doing(stateWith(), { type: "move", from: "1,0", to: "2,0" }));
    expect(undoing(left)).toBe("undo_other_player");
    const undone = undoing(doing(left, { type: "forage", at: "0,0" }));
    expect(undone).toEqual({ ...left, undoRecord: { ...left.undoRecord, takenBackCount: 1 } });
  });

  it("changes nothing for a player who has done nothing yet", () => {
    expect(undoing(leftBy(3, stateWith()))).toBe("nothing_to_undo");
  });
});

describe("the end of what can be taken back", () => {
  it("is the end of the turn", () => {
    const ended = doing(doing(stateWith(), { type: "forage", at: "0,0" }), { type: "end_turn" });
    expect(ended.undoRecord).toEqual({ steps: [], stopReason: null, takenBackCount: 0 });
    expect([undoing(ended), undoing(ended, 2)]).toEqual(["not_your_turn", "nothing_to_undo"]);
  });

  it("is not a close of the match", () => {
    const state = stateWith();
    const foraged = doing(state, { type: "forage", at: "0,0" });
    const closed = applied(foraged, { type: "close_match", by: 1, receivedAt: SECOND });
    const continued = applied(closed, { type: "continue_match", by: 1, receivedAt: 2 * SECOND });
    expect(undoing(continued)).toMatchObject({ tribes: [{ food: 3 }, {}, {}] });
  });
});

describe("what the views tell about Undo", () => {
  it("shows every player the number of actions taken back, and never what is kept of them", () => {
    const foraged = doing(stateWith(), { type: "forage", at: "0,0" });
    const undone = doing(doing(foraged, { type: "undo" }), { type: "forage", at: "1,0" });
    const views = [viewFor(undone, 1, 0), viewFor(undone, 2, 0)];
    expect(undone.undoRecord.steps).toHaveLength(1);
    expect(views.map(({ takenBackCount }) => takenBackCount)).toEqual([1, 1]);
    views.forEach((view) => {
      expect(JSON.stringify(view)).not.toMatch(/"(?:undoRecord|steps|stopReason)"/u);
    });
  });

  it("tells a player who may not act why, and nothing of what the other player did", () => {
    const foraged = doing(stateWith(), { type: "forage", at: "0,0" });
    expect(viewFor(foraged, 1, 0).own.actionChecks.undo).toEqual({ kind: "possible" });
    expect(viewFor(foraged, 2, 0).own.actionChecks.undo).toEqual({
      kind: "refused",
      reason: "not_your_turn",
    });
  });
});
