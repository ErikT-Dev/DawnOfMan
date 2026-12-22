import { describe, expect, it } from "vitest";
import type { HexKey } from "../shared/HexKey";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenTribe } from "./GivenTribe";

const EXHAUSTER: GivenTribe = {
  units: [{ at: "0,0" }, { at: "-1,0" }],
  unlocked: ["hex exhaustion", "hex recovery"],
  resources: { Opportunity: 4, Culture: 2 },
};

function stateWith(first: GivenTribe, exhaustedBy?: 1 | 2): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "-1,0", hex: 16 },
      { at: "1,0", hex: 5, ...(exhaustedBy === undefined ? {} : { exhaustedBy }) },
      { at: "6,0", hex: 23 },
    ],
    tribes: { 1: first, 2: { units: [{ at: "6,0" }] } },
  });
}

function exhaust(state: GameState, at: HexKey): ReturnType<typeof apply> {
  return apply(state, { type: "exhaust", by: 1, receivedAt: 0, at });
}

function recover(state: GameState, at: HexKey): ReturnType<typeof apply> {
  return apply(state, { type: "recover", by: 1, receivedAt: 0, at });
}

function supplies(state: GameState): ReadonlyArray<number> {
  return state.tribes.map((tribe) => tribe.exhaustionCounters);
}

describe("exhausting and recovering hexes", () => {
  it("refuses to exhaust a hex that already has a counter", () => {
    expect(exhaust(stateWith(EXHAUSTER, 2), "1,0")).toEqual({ ok: false, error: "cannot_exhaust" });
  });

  it("refuses to exhaust a place that is not on the map", () => {
    expect(exhaust(stateWith(EXHAUSTER), "0,1")).toEqual({ ok: false, error: "cannot_exhaust" });
  });

  it("refuses to exhaust before hex exhaustion is unlocked", () => {
    expect(exhaust(stateWith({ ...EXHAUSTER, unlocked: [] }), "1,0")).toEqual({
      ok: false,
      error: "not_unlocked",
    });
  });

  it("refuses to exhaust a face-down hex", () => {
    const state = stateWith(EXHAUSTER);
    const faceDown = { ...state, hexes: state.hexes.map((hex) => (hex.at === "1,0" ? { ...hex, isFaceUp: false } : hex)) };
    expect(exhaust(faceDown, "1,0")).toEqual({ ok: false, error: "hex_face_down" });
  });

  it("refuses to exhaust a hex not connected to one of the tribe's units", () => {
    const state = stateWith({ ...EXHAUSTER, units: [{ at: "-1,0" }, { at: "-2,0" }] });
    expect(exhaust(state, "1,0")).toEqual({ ok: false, error: "not_neighbouring" });
  });

  it("refuses to exhaust when all of the tribe's counters are on the map", () => {
    const state = stateWith({ ...EXHAUSTER, resources: { Opportunity: 6 } });
    const allOnMap = {
      ...state,
      hexes: state.hexes.map((hex) => (hex.at === "1,0" ? hex : { ...hex, exhaustedBy: 1 as const })),
    };
    expect(exhaust(allOnMap, "1,0")).toEqual({ ok: false, error: "limit_reached" });
  });

  it("refuses to exhaust without an Action left", () => {
    const state = stateWith({ ...EXHAUSTER, action: 0 });
    expect(exhaust(state, "1,0")).toEqual({ ok: false, error: "cannot_pay" });
  });

  it("refuses to recover a hex that has no counter", () => {
    expect(recover(stateWith(EXHAUSTER), "1,0")).toEqual({ ok: false, error: "invalid_choice" });
  });

  it("refuses to recover a hex not connected to one of the tribe's units", () => {
    const state = stateWith({ ...EXHAUSTER, units: [{ at: "-1,0" }, { at: "-2,0" }] }, 2);
    expect(recover(state, "1,0")).toEqual({ ok: false, error: "not_neighbouring" });
  });

  it("takes the counter from the tribe's supply and gives it back to its owner on recovery", () => {
    const given = stateWith(EXHAUSTER, 2);
    expect(supplies(given)).toEqual([3, 2]);
    const exhausted = exhaust(given, "0,0");
    expect(exhausted.ok ? supplies(exhausted.value) : exhausted).toEqual([2, 2]);
    const recovered = recover(given, "1,0");
    expect(recovered.ok ? supplies(recovered.value) : recovered).toEqual([3, 3]);
  });

  it("clears the recovered mark when the turn ends", () => {
    const recovered = recover(stateWith(EXHAUSTER, 2), "1,0");
    const ended = recovered.ok ? apply(recovered.value, { type: "end_turn", by: 1, receivedAt: 0 }) : recovered;
    const hex = ended.ok ? ended.value.hexes.find((candidate) => candidate.at === "1,0") : undefined;
    expect(hex).toMatchObject({ exhaustedBy: null, isRecovered: false });
  });
});

describe("exhausting and recovering with techs", () => {
  it("exhausts with no Opportunity when hex exhaustion costs 0 Opportunity", () => {
    const territoryClaim = {
      card: 86,
      discovered: ["Territory Claim"],
      mastered: [],
      chosen: { "Territory Claim": "hex exhaustion costs 0 Opportunity" },
    };
    const exhausted = exhaust(stateWith({ ...EXHAUSTER, resources: {}, cards: [territoryClaim] }), "1,0");
    expect(exhausted.ok).toBe(true);
  });

  it("recovers with no Culture when hex recovery costs 0 Culture", () => {
    const lifeOnGround = {
      card: 69,
      discovered: ["Life on Ground"],
      mastered: [],
      chosen: { "Life on Ground": "hex recovery costs 0 Culture" },
    };
    const recovered = recover(stateWith({ ...EXHAUSTER, resources: {}, cards: [lifeOnGround] }, 2), "1,0");
    expect(recovered.ok).toBe(true);
  });
});
