import { describe, expect, it } from "vitest";
import type { AbilityCheck } from "../shared/AbilityCheck";
import type { ActionCheck } from "../shared/ActionCheck";
import type { ActionChecks } from "../shared/ActionChecks";
import { DISCOVERY_CARDS } from "../shared/DISCOVERY_CARDS";
import type { GameIntent } from "../shared/GameIntent";
import type { HeldCard } from "../shared/HeldCard";
import { apply } from "./apply";
import { createStateFromGiven } from "./createStateFromGiven";
import type { GameState } from "./GameState";
import type { GivenMatch } from "./GivenMatch";
import type { GivenTribe } from "./GivenTribe";
import { viewFor } from "./viewFor";

const POSSIBLE: ActionCheck = { kind: "possible" };
const NOT_YOUR_TURN: ActionCheck = { kind: "refused", reason: "not_your_turn" };
const NO_TARGET: ActionCheck = { kind: "refused", reason: "no_target" };
const LIMIT_REACHED: ActionCheck = { kind: "refused", reason: "limit_reached" };
const PAIR: GivenTribe = { units: [{ at: "0,0" }, { at: "1,0" }] };
const NEAR: GivenTribe = { units: [{ at: "2,0" }] };

function holding(...techs: ReadonlyArray<string>): ReadonlyArray<HeldCard> {
  return DISCOVERY_CARDS.flatMap(({ card, techs: onCard }) => {
    const discovered = onCard.map(({ name }) => name).filter((name) => techs.includes(name));
    return discovered.length === 0 ? [] : [{ card, discovered, mastered: [], chosen: {} }];
  });
}

function stateWith(
  first: GivenTribe,
  second: GivenTribe = NEAR,
  given: GivenMatch = {},
): GameState {
  return createStateFromGiven({
    hexes: [
      { at: "0,0", hex: 2 },
      { at: "1,0", hex: 12 },
      { at: "2,0", hex: 26 },
    ],
    cardRow: [40, 41, 42],
    tribes: { 1: first, 2: second },
    ...given,
  });
}

function checksOf(state: GameState): ActionChecks {
  return viewFor(state, 1, 0).own.actionChecks;
}

function abilitiesOf(tribe: GivenTribe, second?: GivenTribe): ReadonlyArray<AbilityCheck> {
  return checksOf(stateWith(tribe, second)).abilities;
}

function abilityOf(tribe: GivenTribe, second?: GivenTribe): ActionCheck | undefined {
  return abilitiesOf(tribe, second)[0]?.check;
}

function isAccepted(state: GameState, intent: GameIntent): boolean {
  return apply(state, { ...intent, by: 1, receivedAt: 0 }).ok;
}

describe("why the view says an action of the tribe cannot be taken", () => {
  it("calls possible what the match accepts", () => {
    const state = stateWith(
      {
        ...PAIR,
        action: 9,
        influence: 9,
        health: 6,
        experience: 9,
        markedBoxes: [5],
        unlocked: ["trade"],
        cards: holding("Throwing", "Body Language"),
        resources: { Idea: 1, Production: 1 },
      },
      { ...NEAR, cards: [{ card: 5, discovered: [], mastered: [], chosen: {} }] },
    );
    const checks = checksOf(state);
    const pairs: ReadonlyArray<readonly [ActionCheck | undefined, GameIntent]> = [
      [checks.endTurn, { type: "end_turn" }],
      [checks.takeCards[0]?.check, { type: "take_card", card: 40 }],
      [checks.stealCards[0]?.check, { type: "steal_card", card: 5 }],
      [checks.discover, { type: "discover", techs: ["Picking Up Items"] }],
      [checks.master, { type: "master", target: { kind: "tech", tech: "Body Language" } }],
      [
        checks.traditions[0]?.check,
        { type: "adopt_tradition", tradition: "Choose home terrain", at: "0,0" },
      ],
      [checks.spiritGuidances[10]?.check, { type: "receive_spirit_guidance", number: 11 }],
      [checks.influenceToCraft, { type: "influence_to_craft" }],
      [checks.experienceBoxes[0]?.check, { type: "spend_experience", box: 1 }],
      [checks.clearMarks, { type: "clear_marks" }],
      [checks.trades[0]?.checksByResourcesTaken[0], { type: "trade", with: 2, gain: "Food" }],
    ];
    for (const [check, intent] of pairs) {
      expect([intent.type, check, isAccepted(state, intent)]).toEqual([
        intent.type,
        POSSIBLE,
        true,
      ]);
    }
  });

  it("gives another player's turn as the reason for every action of the tribe", () => {
    const state = stateWith({ ...PAIR, cards: holding("Learning") }, NEAR, { turn: 2 });
    const { units, takeCards, stealCards, traditions, spiritGuidances, ...others } =
      checksOf(state);
    const { experienceBoxes, trades, abilities, ...single } = others;
    const lists = [
      takeCards,
      stealCards,
      traditions,
      spiritGuidances,
      experienceBoxes,
      abilities,
    ];
    expect(units).toHaveLength(2);
    expect(
      [
        ...lists.flat().map(({ check }) => check),
        ...trades.flatMap(({ checksByResourcesTaken }) => checksByResourcesTaken),
        ...Object.values(single),
      ].filter(
        (check) => JSON.stringify(check) !== JSON.stringify(NOT_YOUR_TURN),
      ),
    ).toEqual([]);
  });

  it("counts the Influence that each number of resources costs in a trade", () => {
    const cards = [
      ...holding("Obsidian Money"),
      { card: 116, discovered: ["Bronze"], mastered: [], chosen: { Bronze: "Trade +1 Opportunity" } },
    ];
    const trader = { ...PAIR, unlocked: ["trade"], cards } as const;
    function checksWith(change: Partial<GivenTribe>): unknown {
      return checksOf(stateWith({ ...trader, ...change }, NEAR)).trades[0]?.checksByResourcesTaken;
    }
    expect(checksWith({ influence: 1 })).toEqual([
      POSSIBLE,
      POSSIBLE,
      { kind: "unpaid", needs: { Influence: 2 } },
    ]);
    expect(checksWith({ influence: 0, action: 0 })).toEqual([
      { kind: "unpaid", needs: { Action: 1 } },
      { kind: "unpaid", needs: { Action: 1, Influence: 1 } },
      { kind: "unpaid", needs: { Action: 1, Influence: 2 } },
    ]);
    expect(checksWith({ influence: 0, cards: [...cards, ...holding("Lighthouse")] })).toEqual([
      POSSIBLE,
      POSSIBLE,
      POSSIBLE,
    ]);
  });

  it("says how much experience a box and using all boxes again need", () => {
    const poor = checksOf(stateWith({ ...PAIR, experience: 4, markedBoxes: [1] }));
    expect(poor.experienceBoxes.map(({ check }) => check)).toEqual([
      { kind: "refused", reason: "box_marked" },
      POSSIBLE,
      { kind: "unpaid", needs: { Experience: 5 } },
      { kind: "unpaid", needs: { Experience: 10 } },
    ]);
    expect(poor.clearMarks).toEqual({ kind: "unpaid", needs: { Experience: 6 } });
    expect(checksOf(stateWith({ ...PAIR, experience: 9 })).clearMarks).toEqual(NO_TARGET);
  });

  it("needs a Human for a home terrain, and only one can be chosen", () => {
    function homeTerrainOf(tribe: GivenTribe): ActionCheck | undefined {
      return checksOf(stateWith(tribe)).traditions[0]?.check;
    }
    const rich = { action: 9, influence: 9 };
    const warrior: GivenTribe = { ...rich, units: [{ kind: "Warrior", at: "0,0" }] };
    expect(homeTerrainOf(warrior)).toEqual(NO_TARGET);
    expect(homeTerrainOf({ ...warrior, traditions: { "Choose home terrain": 1 } })).toEqual(
      LIMIT_REACHED,
    );
    expect(homeTerrainOf({ ...PAIR, action: 0, influence: 0 })).toEqual({
      kind: "unpaid",
      needs: { Action: 1, Influence: 1 },
    });
  });

  it("names the price of a mastering and the missing target", () => {
    const cards = holding("Body Language");
    expect(checksOf(stateWith({ ...PAIR, action: 0, cards, resources: { Production: 0 } })).master).toEqual({
      kind: "unpaid",
      needs: { Action: 1, Production: 1 },
    });
    expect(checksOf(stateWith(PAIR)).master).toEqual(NO_TARGET);
  });

  it("offers an ability that lets the player choose what it gives", () => {
    const [choosing] = DISCOVERY_CARDS.flatMap(({ techs }) => techs).filter(({ effect }) =>
      effect.startsWith("Ability: -1 Action +1 Morale or"),
    );
    const cards = holding(choosing?.name ?? "");
    expect(abilityOf({ ...PAIR, action: 1, cards })).toEqual(POSSIBLE);
    expect(abilityOf({ ...PAIR, action: 0, cards })).toEqual({
      kind: "unpaid",
      needs: { Action: 1 },
    });
  });

  it("asks for a settlement where an ability needs one", () => {
    const needing = DISCOVERY_CARDS.flatMap(({ techs }) => techs)
      .filter(
        ({ effect }) =>
          effect === "Ability: turn settlement hex into Birth this turn" ||
          effect.startsWith("Ability: -1 Action, Settlement"),
      )
      .map(({ name }) => name);
    expect(needing).toHaveLength(2);
    for (const name of needing) {
      const tribe: GivenTribe = { ...PAIR, action: 3, cards: holding(name) };
      const settled: GivenTribe = { ...tribe, settlements: [{ level: "settlement", at: "0,0" }] };
      expect(abilityOf(tribe)).toEqual(NO_TARGET);
      expect(abilityOf(settled)).toEqual(POSSIBLE);
      expect(abilityOf({ ...settled, abilitiesUsed: [name] })).toEqual(LIMIT_REACHED);
    }
  });

  it("asks for an untapped unit of the right kind to tap", () => {
    const cards = holding("Wide Diet");
    const tapped: GivenTribe = { units: [{ at: "0,0", isTapped: true }], cards };
    const warrior: GivenTribe = { units: [{ kind: "Warrior", at: "0,0" }], cards };
    expect(abilityOf({ ...PAIR, cards })).toEqual(POSSIBLE);
    expect(abilityOf(tapped)).toEqual({ kind: "refused", reason: "unit_tapped" });
    expect(abilityOf(warrior)).toEqual(NO_TARGET);
  });

  it("offers drawing a card until a trade was made or no holding place is free", () => {
    const cards = holding("Trading");
    const full = [...cards, ...holding("Learning", "Throwing")];
    expect(abilityOf({ ...PAIR, cards })).toEqual(POSSIBLE);
    expect(abilityOf({ ...PAIR, cards, tradedWith: [2] })).toEqual(LIMIT_REACHED);
    expect(abilitiesOf({ ...PAIR, cards: full })).toContainEqual({
      kind: "draw",
      tech: "Trading",
      check: { kind: "refused", reason: "holding_places_full" },
    });
  });

  it("says what a purchase needs and that it is bought once", () => {
    const cards = holding("Culture Identity");
    const bought = { ...PAIR, cards, purchases: ["Culture Identity"] };
    expect(abilityOf({ ...PAIR, cards, resources: { Culture: 3 } })).toEqual({
      kind: "unpaid",
      needs: { Culture: 4 },
    });
    expect(abilityOf({ ...PAIR, cards, resources: { Culture: 4 } })).toEqual(POSSIBLE);
    expect(abilityOf(bought)).toEqual(LIMIT_REACHED);
  });

  it("lets a bonus be chosen later once another player has one", () => {
    const cards = holding("Gathering");
    expect(abilitiesOf({ ...PAIR, cards })).toEqual([
      { kind: "later_choice", tech: "Gathering", check: NO_TARGET },
    ]);
    expect(abilityOf({ ...PAIR, cards }, { ...NEAR, cards: holding("Berry Eating") })).toEqual(
      POSSIBLE,
    );
  });
});
