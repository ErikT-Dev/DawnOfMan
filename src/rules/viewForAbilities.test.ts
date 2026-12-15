import { describe, expect, it } from "vitest";
import { createStateFromGiven } from "./createStateFromGiven";
import { viewFor } from "./viewFor";

const ALL_DISCOVERED = { mastered: [], chosen: {} };

const STATE = createStateFromGiven({
  round: 2,
  turn: 1,
  hexes: [{ at: "0,0", hex: 2 }],
  tribes: {
    1: {
      units: [{ at: "0,0" }],
      cards: [
        { card: 1, discovered: ["Learning"], ...ALL_DISCOVERED },
        { card: 11, discovered: ["Wide Diet"], ...ALL_DISCOVERED },
        { card: 16, discovered: ["Gathering"], ...ALL_DISCOVERED },
      ],
      complete: [],
    },
    2: {
      units: [{ at: "0,0" }],
      cards: [
        { card: 5, discovered: ["Berry Eating"], ...ALL_DISCOVERED },
        { card: 63, discovered: ["Trading"], ...ALL_DISCOVERED },
        { card: 30, discovered: ["Culture Identity"], ...ALL_DISCOVERED },
        { card: 17, discovered: ["Counting"], ...ALL_DISCOVERED },
      ],
    },
  },
});

describe("viewFor abilities", () => {
  it("lists each ability, tap ability and open later choice with the uses left", () => {
    const [own] = viewFor(STATE, 1, 0).tribes;
    expect(own?.abilities).toEqual([
      {
        kind: "ability",
        tech: "Learning",
        text: "Ability: -1 Influence +1 Food (limit 1)",
        choices: [],
        usesLeft: 1,
      },
      { kind: "tap", tech: "Wide Diet", text: "Ability: tap [Human] +2 Food", unit: "Human" },
      {
        kind: "later_choice",
        tech: "Gathering",
        text: "Choose a food type bonus another player has for you too",
      },
    ]);
    const used = { ...STATE, tribes: STATE.tribes.map((tribe) => ({ ...tribe, abilitiesUsed: ["Learning"] })) };
    expect(viewFor(used, 1, 0).tribes[0]?.abilities[0]).toEqual(
      expect.objectContaining({ tech: "Learning", usesLeft: 0 }),
    );
  });

  it("lists a draw while no trade was made and a purchase until it is bought", () => {
    const other = viewFor(STATE, 1, 0).tribes[1];
    expect(other?.abilities.map(({ kind, tech }) => [kind, tech])).toEqual([
      ["draw", "Trading"],
      ["purchase", "Culture Identity"],
    ]);
    const traded = {
      ...STATE,
      tribes: STATE.tribes.map((tribe) =>
        tribe.seat === 2 ? { ...tribe, tradedWith: [1 as const], purchases: ["Culture Identity"] } : tribe,
      ),
    };
    expect(viewFor(traded, 1, 0).tribes[1]?.abilities).toEqual([
      expect.objectContaining({ tech: "Trading", usesLeft: 0 }),
      expect.objectContaining({ tech: "Culture Identity", usesLeft: 0 }),
    ]);
  });

  it("names the gains of an ability with a choice", () => {
    const state = createStateFromGiven({
      round: 2,
      turn: 1,
      hexes: [{ at: "0,0", hex: 2 }],
      tribes: { 1: { cards: [{ card: 135, discovered: ["Horse Messenger"], ...ALL_DISCOVERED }] } },
    });
    expect(viewFor(state, 1, 0).tribes[0]?.abilities).toEqual([
      expect.objectContaining({ tech: "Horse Messenger", choices: ["Morale", "Opportunity"] }),
    ]);
  });

  it("shows the resources the trade techs offer and the viewer's Gathering options", () => {
    expect(viewFor(STATE, 1, 0).tribes[1]?.tradeResources).toEqual(["Skill"]);
    expect(viewFor(STATE, 1, 0).gatheringOptions).toEqual(["Berry Eating"]);
    expect(viewFor(STATE, 2, 0).gatheringOptions).toEqual([]);
  });
});
