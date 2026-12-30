import { describe, expect, it } from "vitest";
import { NO_EVENT_HINTS } from "../shared/NO_EVENT_HINTS";
import { NO_TILE_CHOICES } from "../shared/NO_TILE_CHOICES";
import { createMatch } from "./createMatch";
import { createStateFromGiven } from "./createStateFromGiven";
import { hexDistance } from "./hexDistance";
import { sharedViewOf } from "./sharedViewOf";
import { START_FOOD_PRICES } from "./testing/START_FOOD_PRICES";
import { upkeepPartsOf } from "./upkeepPartsOf";
import { viewFor } from "./viewFor";

const UNEVENTFUL = { eventHints: NO_EVENT_HINTS, hexesPerScouting: 2, scouting: null } as const;
const STATE = createStateFromGiven({
  round: 2,
  turn: 2,
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "1,0", hex: 12, faceDown: true },
    { at: "3,0", hex: 4 },
  ],
  tribes: {
    1: { units: [{ at: "0,0", movesUsed: 1 }], action: 0 },
    2: {
      units: [{ kind: "Leader", at: "3,0", isTapped: true }],
      food: 5,
      resources: { Skill: 2 },
      markedBoxes: [1, 3],
      cards: [{ card: 1, discovered: ["Learning"], mastered: [], chosen: {} }],
      unlocked: ["trade"],
    },
  },
  cardRow: [4, 7, 9],
  discards: [2, 3],
  events: ["Taiga", "Berries", "Empty"],
});

const STATE_ONLY_TRIBE_FIELDS: ReadonlyArray<string> = [
  "boxTenUses",
  "turnMoves",
  "turnHunts",
  "freeMovesUsed",
  "departure",
  "pieceOrder",
  "nextPieceId",
];

describe("viewFor", () => {
  it("shows the player their seat, state version, round, season and whose turn it is", () => {
    const view = viewFor(STATE, 1, 7);
    expect([view.seat, view.stateVersion, view.round, view.season, view.turn]).toEqual([
      1,
      7,
      2,
      "winter",
      2,
    ]);
    expect(viewFor({ ...STATE, round: 3 }, 1, 7).season).toBe("summer");
  });

  it("shows every player the whole board of every tribe", () => {
    const upkeepLevels = [0, 3];
    const upkeepCosts = [
      { Food: 0, Culture: 0, Opportunity: 0 },
      { Food: 1, Culture: 0, Opportunity: 0 },
    ];
    const upkeepTotals = [
      { Food: 2, Culture: 0, Opportunity: 0 },
      { Food: 3, Culture: 0, Opportunity: 0 },
    ];
    const endOfTurnLosses = [
      { food: 2, health: 0, willLoseUnit: false },
      { food: 3, health: 0, willLoseUnit: false },
    ];
    const abilities = [
      [],
      [
        {
          kind: "ability",
          tech: "Learning",
          text: "Ability: -1 Influence +1 Food (limit 1)",
          choices: [],
          usesLeft: 1,
        },
      ],
    ];
    const endPoints = [0, 1];
    const expected = STATE.tribes.map((tribe, index) => ({
      ...Object.fromEntries(
        Object.entries(tribe).filter(([field]) => !STATE_ONLY_TRIBE_FIELDS.includes(field)),
      ),
      units: tribe.units.map((unit) => ({ ...unit, id: undefined })),
      settlements: [],
      endPoints: endPoints[index],
      upkeepLevel: upkeepLevels[index],
      upkeepCost: upkeepCosts[index],
      upkeep: {
        parts: upkeepPartsOf(tribe),
        partsAddUpTo: upkeepLevels[index],
        foodForUnits: 2,
        total: upkeepTotals[index],
      },
      endOfTurnLoss: endOfTurnLosses[index],
      holdingPlaces: 3,
      abilities: abilities[index],
      tradeResources: [],
      masterTargets: [],
      isAway: false,
      hasLeft: false,
    }));
    expect(viewFor(STATE, 1, 0).tribes).toEqual(expected);
    expect(viewFor(STATE, 2, 0).tribes).toEqual(expected);
    expect(viewFor(STATE, 2, 0).tribes[0]?.units).toEqual([
      { kind: "Human", at: "0,0", movesUsed: 1, isTapped: false, isNew: false },
    ]);
  });

  it("shows every player which tribes' players are away", () => {
    const shared = sharedViewOf(STATE, [2]);
    expect(viewFor(STATE, 1, 0, shared).tribes.map(({ seat, isAway }) => [seat, isAway])).toEqual([
      [1, false],
      [2, true],
    ]);
    expect(viewFor(STATE, 2, 0, shared).tribes.map(({ isAway }) => isAway)).toEqual([false, true]);
  });

  it("shows face-up hexes with their number, land, forage and extra type and printed effect and face-down hexes only by place", () => {
    expect(viewFor(STATE, 2, 0).hexes).toEqual([
      { kind: "face_up", at: "0,0", hex: 2, land: "Forest", forage: "Food", extra: "Mushrooms", effect: { Food: 3 }, exhaustedBy: null, isRecovered: false, eventSpot: null, needsPlentyChoice: false },
      { kind: "face_down", at: "1,0" },
      { kind: "face_up", at: "3,0", hex: 4, land: "Wetlands", forage: "Food", extra: "Berries", effect: { Food: 3 }, exhaustedBy: null, isRecovered: false, eventSpot: "Easy going", needsPlentyChoice: false },
    ]);
  });

  it("names on each face-up hex the one event that happens on it and whether foraging it needs Plenty's choice", () => {
    const state = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 1 },
        { at: "2,0", hex: 4 },
      ],
      tribes: { 1: { units: [{ at: "0,0" }] }, 2: { units: [{ at: "2,0" }] } },
      events: ["Forest", "Berries", "Wetlands"],
    });
    expect(
      viewFor(state, 1, 0).hexes.map((hex) =>
        hex.kind === "face_up" ? [hex.at, hex.eventSpot, hex.needsPlentyChoice] : [],
      ),
    ).toEqual([
      ["0,0", "Inhospitable", false],
      ["1,0", "Plenty", true],
      ["2,0", "Easy going", false],
    ]);
  });

  it("asks Plenty's choice on the viewer's own settlement hex turned into Birth this turn, for that viewer only", () => {
    const state = createStateFromGiven({
      hexes: [{ at: "0,0", hex: 2 }],
      tribes: { 1: { units: [{ at: "0,0" }], settlements: [{ level: "settlement", at: "0,0" }], settlementBirthHex: "0,0" }, 2: { units: [] } },
      events: ["Empty", "Empty", "Forest"],
    });
    expect(viewFor(state, 1, 0).hexes).toEqual([
      expect.objectContaining({ at: "0,0", needsPlentyChoice: true }),
    ]);
    expect(viewFor(state, 2, 0).hexes).toEqual([
      expect.objectContaining({ at: "0,0", needsPlentyChoice: false }),
    ]);
  });

  it("shows only the viewing tribe its own forage amounts, food-type tech marks and domestication range", () => {
    const state = createStateFromGiven({
      hexes: [
        { at: "0,0", hex: 2 },
        { at: "1,0", hex: 12, faceDown: true },
        { at: "3,0", hex: 4 },
      ],
      tribes: {
        1: {
          units: [{ at: "0,0" }],
          cards: [{ card: 5, discovered: ["Berry Eating"], mastered: [], chosen: {} }],
        },
        2: {
          units: [{ at: "3,0" }],
          cards: [{ card: 81, discovered: ["Domestic Grain"], mastered: [], chosen: {} }],
        },
      },
    });
    expect({ ...viewFor(state, 1, 0).own, actionChecks: undefined }).toEqual({
      foodPrices: START_FOOD_PRICES,
      hexes: [
        { at: "0,0", effect: { Food: 3 }, hasFoodTypeTech: false },
        { at: "3,0", effect: { Food: 4 }, hasFoodTypeTech: true },
      ],
      pieces: [{ kind: "unit", id: 1, unitKind: "Human", at: "0,0" }],
      learnings: {
        bonuses: [],
        lasting: [],
      },
      stealPrices: [],
      boardActions: { boxes: [], clearMarks: false, influenceToCraft: true },
      tileBonuses: [
        {
          hexes: "Berries",
          connectedTo: null,
          gain: { Food: 1 },
          at: ["3,0"],
          from: ["Berry Eating"],
        },
      ],
      tileChoices: {
        ...NO_TILE_CHOICES,
 homeTerrain: ["0,0"],
        units: [
          {
            unit: "0,0",
            move: [],
            scout: ["1,0"],
            attack: [],
            create: [],
            buildHelpers: [],
            upgradeHelpers: [],
            rebuild: [],
            domesticate: [],
          },
        ],
      },
      ...UNEVENTFUL,
    });
    expect({ ...viewFor(state, 2, 0).own, actionChecks: undefined }).toEqual({
      foodPrices: START_FOOD_PRICES,
      pieces: [{ kind: "unit", id: 1, unitKind: "Human", at: "3,0" }],
      hexes: [
        { at: "0,0", effect: { Food: 3 }, hasFoodTypeTech: false },
        { at: "3,0", effect: { Food: 3 }, hasFoodTypeTech: false },
      ],
      learnings: {
        bonuses: [
          {
            text: "Domestication range +1 and domestication costs 1 Production less",
            from: ["Domestic Grain"],
          },
        ],
        lasting: [],
      },
      stealPrices: [],
      boardActions: { boxes: [], clearMarks: false, influenceToCraft: true },
      tileBonuses: [],
      tileChoices: NO_TILE_CHOICES,
      ...UNEVENTFUL,
    });
  });

  it("shows the viewer's own amounts on their settlement hex turned into Birth this turn", () => {
    const state = createStateFromGiven({
      hexes: [{ at: "0,0", hex: 2 }],
      tribes: { 1: { units: [{ at: "0,0" }], settlements: [{ level: "settlement", at: "0,0" }], settlementBirthHex: "0,0" }, 2: { units: [] } },
    });
    expect(viewFor(state, 1, 0).own.hexes).toEqual([
      { at: "0,0", effect: { Birth: 1, Food: -6, Health: -2 }, hasFoodTypeTech: false },
    ]);
    expect(viewFor(state, 2, 0).own.hexes).toEqual([
      { at: "0,0", effect: { Food: 3 }, hasFoodTypeTech: false },
    ]);
  });

  it("shows the card row, the discards, the event cards and the number of cards left in each deck", () => {
    const view = viewFor(STATE, 1, 3);
    expect(view).toMatchObject({
      deckInPlay: 0,
      cardsTaken: 0,
      cardRow: [4, 7, 9],
      discards: [2, 3],
      events: ["Taiga", "Berries", "Empty"],
      decksLeft: STATE.decks.map((deck) => deck.length),
      eventDeckLeft: 21,
    });
  });

  it("never shows a deck's cards, the event deck's cards or the seed", () => {
    const text = JSON.stringify(viewFor(STATE, 2, 1));
    const deckStarts = [...STATE.decks, STATE.eventDeck].map((deck) =>
      JSON.stringify(deck.slice(0, 3)).slice(1, -1),
    );
    expect(deckStarts.filter((start) => text.includes(start))).toEqual([]);
    expect(text).not.toMatch(/"(?:decks|eventDeck|seed)"/u);
  });

  it("lists only the hexes in sight, by place, so their order tells nothing about the face-down hexes", () => {
    [1, 2, 3].forEach((seed) => {
      const { state } = createMatch(2, seed, 0);
      const shown = viewFor(state, 1, 0).hexes;
      const axials = shown.map(({ at }) => at.split(",").map(Number));
      const isByPlace = axials.every((axial, index) => {
        const [q = 0, r = 0] = axial;
        const [previousQ = -Infinity, previousR = -Infinity] = axials[index - 1] ?? [];
        return q > previousQ || (q === previousQ && r > previousR);
      });
      const numberAt = new Map(state.hexes.map((hex) => [hex.at, hex.hex]));
      const faceDownNumbers = shown
        .filter((hex) => hex.kind === "face_down")
        .map(({ at }) => numberAt.get(at) ?? 0);
      expect(isByPlace).toBe(true);
      expect(shown.map(({ at }) => at).sort()).toEqual(
        state.hexes
          .filter(({ at }) => state.hexes.some((other) => other.isFaceUp && hexDistance(other.at, at) <= 1))
          .map(({ at }) => at)
          .sort(),
      );
      expect(shown.length).toBeLessThan(state.hexes.length);
      expect(faceDownNumbers).not.toEqual([...faceDownNumbers].sort((first, second) => first - second));
    });
  });
});
