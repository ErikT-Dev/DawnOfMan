import { describe, expect, it } from "vitest";
import { parseServerMessage } from "./parseServerMessage";
import { PROTOCOL_VERSION } from "./PROTOCOL_VERSION";
import { sampleCardsView } from "./testing/sampleCardsView";
import { sampleTribe } from "./testing/sampleTribe";

const VIEW = {
  seat: 1,
  stateVersion: 2,
  round: 1,
  season: "summer",
  turn: 2,
  takenBackCount: 3,
  hexes: [
    {
      kind: "face_up",
      at: "0,0",
      hex: 2,
      land: "Forest",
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
      hex: 12,
      land: "Mountain Belt",
      forage: "Food",
      extra: "Mountain",
      effect: { Food: 3, Health: -1 },
      exhaustedBy: null,
      isRecovered: false,
      eventSpot: null,
      needsPlentyChoice: false,
    },
    { kind: "face_down", at: "2,0" },
  ],
  tribes: [sampleTribe(1, ["0,0"], { action: 1 }), sampleTribe(2, [])],
  ...sampleCardsView(),
  waitingChoice: { kind: "make_room", by: 2, resource: "Idea" },
  own: {
    hexes: [
      { at: "0,0", effect: { Food: 4 }, hasFoodTypeTech: true },
      { at: "1,0", effect: { Food: 3, Health: -1 }, hasFoodTypeTech: false },
    ],
    learnings: {
      bonuses: [{ text: "Scouting +1 Food", from: ["Migration"] }],
      lasting: [
        { kind: "unlocked", part: "trade", from: { kind: "met_tribe" } },
        {
          kind: "change",
          change: "upkeep_level",
          amount: -1,
          from: { kind: "spirit_guidance", guidance: 3 },
        },
        { kind: "domestication", domestication: "animals" },
      ],
    },
    pieces: [
      { kind: "settlement", id: 3, level: "village", at: "0,0" },
      { kind: "unit", id: 1, unitKind: "Human", at: "0,0" },
    ],
    stealPrices: [{ card: 5, influence: 4 }],
    foodPrices: [
      { action: { type: "scout" }, food: 0, health: 1, missingFood: 1 },
      { action: { type: "forage", at: "0,0" }, food: 6, health: 2, missingFood: 0 },
      {
        action: { type: "receive_spirit_guidance", number: 4 },
        food: 3,
        health: 6,
        missingFood: 6,
      },
      { action: { type: "use_ability", tech: "Cheese" }, food: 1, health: 1, missingFood: 1 },
    ],
    tileBonuses: [
      {
        hexes: "Health",
        connectedTo: "Waterbody",
        gain: { Health: 1 },
        at: ["0,0"],
        from: ["Water Sense"],
      },
    ],
    tileChoices: {
      units: [
        {
          unit: "0,0",
          move: ["1,0"],
          scout: ["-1,0"],
          attack: ["0,1"],
          create: [{ partner: "1,-1", at: ["1,0"] }],
          buildHelpers: ["1,-1"],
          upgradeHelpers: [],
          rebuild: [{ level: "village", helpers: ["1,-1"] }],
          domesticate: [{ kind: "animals", at: ["0,0"] }],
        },
      ],
      exhaust: ["0,0"],
      recover: ["1,0"],
      homeTerrain: ["0,0"],
      escape: [{ at: "2,0", path: ["1,0", "2,0"] }],
    },
    actionChecks: {
      units: [
        {
          unit: "0,0",
          canAct: true,
          actions: [
            { action: "move", check: { kind: "possible" } },
            { action: "scout", check: { kind: "refused", reason: "no_target" } },
            { action: "rebuild", level: null, check: { kind: "refused", reason: "not_unlocked" } },
            {
              action: "rebuild",
              level: "village",
              check: { kind: "unpaid", needs: { Action: 2 } },
            },
          ],
        },
      ],
      exhaust: { kind: "refused", reason: "limit_reached" },
      recover: { kind: "possible" },
      endTurn: { kind: "possible" },
      undo: { kind: "refused", reason: "undo_revealed" },
      takeCards: [{ card: 3, check: { kind: "unpaid", needs: { Influence: 1 } } }],
      stealCards: [{ card: 5, check: { kind: "possible" } }],
      discover: { kind: "refused", reason: "no_target" },
      master: { kind: "possible" },
      traditions: [{ tradition: "Better storage", check: { kind: "possible" } }],
      spiritGuidances: [{ number: 11, check: { kind: "possible" } }],
      influenceToCraft: { kind: "possible" },
      experienceBoxes: [{ box: 10, check: { kind: "unpaid", needs: { Experience: 10 } } }],
      clearMarks: { kind: "refused", reason: "no_target" },
      trades: [
        { with: 2, checksByResourcesTaken: [{ kind: "refused", reason: "out_of_trade_range" }] },
      ],
      abilities: [{ kind: "draw", tech: "Trading", check: { kind: "possible" } }],
    },
    overflowingForages: ["0,0"],
    eventHints: {
      freeMoves: [{ from: "0,0", to: "1,0" }],
      plentyExtras: [{ at: "0,0", forage: 1, hunt: 0 }],
      onInhospitable: ["0,0"],
    },
    hexesPerScouting: 2,
    scouting: {
      unit: "0,0",
      opened: ["1,0"],
      canUncover: ["2,0"],
      canEnter: [],
      cannotEnter: [{ at: "1,0", why: "storm" }],
    },
  },
};

function parse(message: unknown): ReturnType<typeof parseServerMessage> {
  return parseServerMessage(JSON.stringify(message));
}

describe("parseServerMessage", () => {
  it("reads a view, an accepted action and a rejection", () => {
    const messages = [
      { type: "view", protocolVersion: PROTOCOL_VERSION, serverTime: 0, view: VIEW },
      { type: "accepted", protocolVersion: PROTOCOL_VERSION, actionId: "a1" },
      { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId: "a1", reason: "cannot_pay" },
      {
        type: "rejected",
        protocolVersion: PROTOCOL_VERSION,
        actionId: null,
        reason: "stale_state",
      },
    ];
    expect(messages.map(parse)).toEqual(messages.map((value) => ({ ok: true, value })));
  });

  it("rejects a hex view of no known kind as malformed", () => {
    const view = { ...VIEW, hexes: [{ at: "0,0", hex: 2, land: "Forest", forage: "Food" }] };
    expect(parse({ type: "view", protocolVersion: PROTOCOL_VERSION, serverTime: 0, view })).toEqual(
      {
        ok: false,
        error: "malformed_message",
      },
    );
  });

  it("rejects text that is not JSON as malformed", () => {
    expect(parseServerMessage("view")).toEqual({ ok: false, error: "malformed_message" });
  });

  it("rejects a view with a seat outside the game as malformed", () => {
    const view = { ...VIEW, turn: 5 };
    expect(parse({ type: "view", protocolVersion: PROTOCOL_VERSION, serverTime: 0, view })).toEqual(
      {
        ok: false,
        error: "malformed_message",
      },
    );
  });

  it("rejects a view without the viewer's own part or with a negative number of hexes per scouting as malformed", () => {
    const { own, ...withoutOwn } = VIEW;
    const negativeCount = { ...VIEW, own: { ...own, hexesPerScouting: -1 } };
    expect(
      [withoutOwn, negativeCount].map((view) =>
        parse({ type: "view", protocolVersion: PROTOCOL_VERSION, serverTime: 0, view }),
      ),
    ).toEqual([
      { ok: false, error: "malformed_message" },
      { ok: false, error: "malformed_message" },
    ]);
  });

  it("rejects a view whose Learnings miss a list or name an unknown lasting gain as malformed", () => {
    const { own } = VIEW;
    const { bonuses, ...withoutBonuses } = own.learnings;
    const unknownGain = {
      ...own.learnings,
      lasting: [{ kind: "wings", from: { kind: "met_tribe" } }],
    };
    expect(
      [{ ...withoutBonuses }, unknownGain].map((learnings) =>
        parse({
          type: "view",
          protocolVersion: PROTOCOL_VERSION,
          view: { ...VIEW, own: { ...own, learnings } },
        }),
      ),
    ).toEqual([
      { ok: false, error: "malformed_message" },
      { ok: false, error: "malformed_message" },
    ]);
    expect(bonuses).toHaveLength(1);
  });

  it("rejects a view with a price, a tile bonus, an action check or a scouting out of shape as malformed", () => {
    const { own } = VIEW;
    const outOfShape = [
      { pieces: [{ kind: "unit", id: 0, unitKind: "Human", at: "0,0" }] },
      { stealPrices: [{ card: 5, influence: -1 }] },
      { foodPrices: own.foodPrices.map((price) => ({ ...price, health: -1 })) },
      { tileBonuses: own.tileBonuses.map((bonus) => ({ ...bonus, at: ["here"] })) },
      { tileChoices: { ...own.tileChoices, exhaust: ["here"] } },
      { actionChecks: { ...own.actionChecks, recover: { kind: "refused", reason: "rain" } } },
      { actionChecks: { ...own.actionChecks, master: { kind: "unpaid", needs: { Rain: 1 } } } },
      { actionChecks: { ...own.actionChecks, trades: [{ with: 2, checksByResourcesTaken: [] }] } },
      { scouting: { ...own.scouting, opened: ["here"] } },
    ];
    expect(
      outOfShape.map((change) =>
        parse({
          type: "view",
          protocolVersion: PROTOCOL_VERSION,
          view: { ...VIEW, own: { ...own, ...change } },
        }),
      ),
    ).toEqual(outOfShape.map(() => ({ ok: false, error: "malformed_message" })));
  });

  it("rejects a rejection with an unknown reason as malformed", () => {
    const rejection = { type: "rejected", protocolVersion: PROTOCOL_VERSION, actionId: null };
    expect(parse({ ...rejection, reason: "because" })).toEqual({
      ok: false,
      error: "malformed_message",
    });
  });
});
