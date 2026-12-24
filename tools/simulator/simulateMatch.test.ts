import { describe, expect, it } from "vitest";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import { describeFailure } from "./describeFailure.ts";
import { fastestSlowestAction } from "./fastestSlowestAction.ts";
import { simulateMatch } from "./simulateMatch.ts";
import { tallyAcceptedAction } from "./tallyAcceptedAction.ts";
import { tallyShortfalls } from "./tallyShortfalls.ts";
import { timeTallyShortfalls } from "./timeTallyShortfalls.ts";

const OPTIONS = {
  seed: 42,
  players: 3,
  start: "everything_unlocked",
  maxSteps: 60,
  maxRounds: Number.POSITIVE_INFINITY,
  acceptedActions: Number.POSITIVE_INFINITY,
  hostileShare: 0.3,
  leavingShare: 0,
  longestThinkMs: 5000,
  shouldCheckInvariants: true,
} as const;

const TWO_MATCHES_TIMEOUT_MS = 30_000;

describe("simulateMatch", () => {
  it("plays the same match again from the same seed", { timeout: TWO_MATCHES_TIMEOUT_MS }, () => {
    const { actionMilliseconds: firstTimes, ...first } = simulateMatch(OPTIONS);
    const { actionMilliseconds: secondTimes, ...second } = simulateMatch(OPTIONS);
    expect(second).toEqual(first);
    expect(secondTimes).toHaveLength(firstTimes.length);
  });

  it("plays random and hostile steps with every invariant holding", () => {
    const match = simulateMatch(OPTIONS);
    expect(match.failures).toEqual([]);
    expect([match.steps, match.accepted > 0, match.rejected > 0]).toEqual([60, true, true]);
  });

  it("lets players leave until one of them wins, with every invariant holding", () => {
    const match = simulateMatch({ ...OPTIONS, leavingShare: 0.1 });
    expect(match.failures).toEqual([]);
    expect([match.hasEnded, match.tally.playersLeft]).toEqual([true, 2]);
  });

  it("stops once the match has the accepted actions it asked for", () => {
    const match = simulateMatch({ ...OPTIONS, acceptedActions: 10, hostileShare: 0 });
    expect([match.accepted, match.mostRowsWrittenPerAction]).toEqual([10, 2]);
  });

  it("sets the room's alarm for the first turn and counts the room awake until it hibernates", () => {
    expect(simulateMatch({ ...OPTIONS, maxSteps: 0 }).timeTally).toEqual({
      turns: 1,
      turnTimeOuts: 0,
      choiceTimeOuts: 0,
      alarmWrites: 1,
      alarmRuns: 0,
      awakeMs: 10_000,
    });
  });

  it("lets turns and choices run out of time with every invariant holding", () => {
    const match = simulateMatch({ ...OPTIONS, seed: 7 });
    const { turnTimeOuts, choiceTimeOuts, alarmRuns } = match.timeTally;
    expect(match.failures).toEqual([]);
    expect([turnTimeOuts > 0, choiceTimeOuts > 0, alarmRuns]).toEqual([
      true,
      true,
      turnTimeOuts + choiceTimeOuts,
    ]);
  });

  it("saves and loads a match while an attack waits for its escape", () => {
    const match = simulateMatch({ ...OPTIONS, seed: 57, maxSteps: 200, hostileShare: 0.2 });
    expect([match.failures, match.tally.escapes > 0]).toEqual([[], true]);
  });

  it("names a turn and a choice that no simulated match let run out of time", () => {
    const played = { options: OPTIONS, match: simulateMatch({ ...OPTIONS, maxSteps: 0 }) };
    const timedOut = {
      ...played,
      match: { ...played.match, timeTally: { ...played.match.timeTally, turnTimeOuts: 1 } },
    };
    expect(timeTallyShortfalls([played])).toEqual([
      "the simulated matches let no turn run out of time",
      "the simulated matches let no choice run out of time",
    ]);
    expect(timeTallyShortfalls([played, timedOut])).toEqual([
      "the simulated matches let no choice run out of time",
    ]);
  });

  it("describes a failure with its seed and the steps that lead to it", () => {
    const failure = {
      id: "one-unit-per-hex",
      problem: "hex 0,0 holds more than one unit",
      step: 2,
      stepLog: ["seat 1 end_turn", "seat 2 end_turn"],
    };
    expect(
      describeFailure(
        { options: OPTIONS, match: simulateMatch({ ...OPTIONS, maxSteps: 0 }) },
        failure,
      ),
    ).toBe(
      "seed 42, 3 players, after step 2: hex 0,0 holds more than one unit (steps: 1. seat 1 end_turn; 2. seat 2 end_turn)",
    );
  });
});

describe("fastestSlowestAction", () => {
  it("keeps each action's fastest repeat and reports the slowest of those", () => {
    expect(
      fastestSlowestAction([
        [3, 9, 1],
        [4, 2, 1],
        [1, 5, 2],
      ]),
    ).toBe(2);
    expect(fastestSlowestAction([])).toBe(0);
  });
});

describe("the simulator's count of attacks, escapes and trades", () => {
  const before = createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 4 },
      { at: "2,0", hex: 7 },
    ],
    tribes: {
      1: { units: [{ at: "0,0", kind: "Warrior" }, { at: "-1,0" }] },
      2: { units: [{ at: "1,0" }, { at: "5,0" }] },
    },
  });
  const attack = { type: "attack", by: 1, receivedAt: 0, from: "0,0", to: "1,0" } as const;
  const none = {
    attacks: 0,
    escapes: 0,
    trades: 0,
    settlementsBuilt: 0,
    traditionsAdopted: 0,
    playersLeft: 0,
  };

  it("counts an attack whose attacked unit escapes, and a trade", () => {
    const escaped = tallyAcceptedAction(none, attack, { before, after: before });
    const traded = tallyAcceptedAction(
      escaped,
      { type: "trade", by: 1, receivedAt: 0, with: 2, gain: "Food" },
      {
        before,
        after: before,
      },
    );
    expect(traded).toEqual({ ...none, attacks: 1, escapes: 1, trades: 1 });
  });

  it("counts an attack whose attacked unit is lost without an escape", () => {
    const after = {
      ...before,
      tribes: before.tribes.map((tribe) =>
        tribe.seat === 2 ? { ...tribe, units: tribe.units.slice(1) } : tribe,
      ),
    };
    expect(tallyAcceptedAction(none, attack, { before, after })).toEqual({ ...none, attacks: 1 });
  });

  it("counts a settlement built and a tradition adopted", () => {
    const built = tallyAcceptedAction(
      none,
      { type: "build", by: 1, receivedAt: 0, at: "0,0", helper: "1,0" },
      { before, after: before },
    );
    const adopted = tallyAcceptedAction(
      built,
      { type: "adopt_tradition", by: 1, receivedAt: 0, tradition: "Better storage" },
      { before, after: before },
    );
    expect(adopted).toEqual({ ...none, settlementsBuilt: 1, traditionsAdopted: 1 });
  });

  it("names each of attacks, escapes and trades that the matches with every part unlocked lack", () => {
    const played = { options: OPTIONS, match: simulateMatch({ ...OPTIONS, maxSteps: 0 }) };
    const dealt = { ...played, options: { ...OPTIONS, start: "dealt" } as const };
    const traded = {
      ...played,
      match: {
        ...played.match,
        tally: { ...none, trades: 2, settlementsBuilt: 1, traditionsAdopted: 1, playersLeft: 1 },
      },
    };
    expect(tallyShortfalls([dealt, traded])).toEqual([
      "the simulated matches with every part unlocked made no attacks",
      "the simulated matches with every part unlocked made no escapes",
    ]);
  });

  it("names a settlement, a tradition and a player leaving that no simulated match had", () => {
    const played = { options: OPTIONS, match: simulateMatch({ ...OPTIONS, maxSteps: 0 }) };
    const fought = {
      ...played,
      match: { ...played.match, tally: { ...none, attacks: 1, escapes: 1, trades: 1 } },
    };
    expect(tallyShortfalls([fought])).toEqual([
      "the simulated matches built no settlement",
      "the simulated matches adopted no tradition",
      "no player left a simulated match",
    ]);
  });
});
