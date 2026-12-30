import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createSeededRng } from "../../src/rules/createSeededRng.ts";
import { createStateFromGiven } from "../../src/rules/createStateFromGiven.ts";
import type { GameState } from "../../src/rules/GameState.ts";
import { ACCOUNT_ID_SCHEMA } from "../../src/shared/ACCOUNT_ID_SCHEMA.ts";
import type { AccountId } from "../../src/shared/AccountId.ts";
import { createRoomMatch } from "../../src/server/createRoomMatch.ts";
import { handleRoomMessage } from "../../src/server/handleRoomMessage.ts";
import { viewMessageFor } from "../../src/server/viewMessageFor.ts";
import type { WaitingChoice } from "../../src/shared/WaitingChoice.ts";
import { buildSimulatedStep } from "./buildSimulatedStep.ts";
import type { ChoiceStepKind } from "./ChoiceStepKind.ts";

const GIVEN_STATE = createStateFromGiven({
  hexes: [
    { at: "0,0", hex: 2 },
    { at: "1,0", hex: 3 },
    { at: "2,0", hex: 4 },
  ],
  tribes: { 1: { units: [{ at: "0,0" }, { at: "1,0" }] }, 2: { units: [{ at: "2,0" }] } },
});

function stateWith(waitingChoice: WaitingChoice | null): GameState {
  return {
    ...GIVEN_STATE,
    waitingChoice,
    tribes: GIVEN_STATE.tribes.map((tribe) =>
      tribe.seat === 1
        ? {
            ...tribe,
            markedBoxes: [1],
            resourceLimit: 2,
            resources: { ...tribe.resources, Opportunity: 2, Production: 0, Idea: 0 },
          }
        : tribe,
    ),
  };
}

function reasonOf(state: GameState, kind: ChoiceStepKind): string {
  const accounts = new Map<string, AccountId>(
    state.tribes.map(({ seat }) => [
      `t${String(seat)}`,
      v.parse(ACCOUNT_ID_SCHEMA, `a${String(seat)}`),
    ]),
  );
  const room = createRoomMatch(
    state,
    state.tribes.map(({ seat }) => ({
      seat,
      account: v.parse(ACCOUNT_ID_SCHEMA, `a${String(seat)}`),
    })),
  );
  const step = buildSimulatedStep(
    {
      actingSeat: state.waitingChoice?.by ?? state.turn,
      seats: room.players.map(({ seat }) => seat),
      heldViews: new Map(
        room.players.map((player) => [player.seat, viewMessageFor(state, player, 0).view]),
      ),
      lastActionMessages: new Map(),
      tokenOf: (seat) => `t${String(seat)}`,
      stepNumber: 1,
      rng: createSeededRng(1),
    },
    kind,
  );
  const { reply } = handleRoomMessage(room, step.raw, (token) => accounts.get(token) ?? null, 0);
  return reply.type === "rejected" ? reply.reason : reply.type;
}

describe("the simulator's hostile steps on the tribe's board and its choices", () => {
  it("are rejected while no choice waits", () => {
    const state = stateWith(null);
    expect([
      reasonOf(state, "box_already_marked"),
      reasonOf(state, "make_room_not_held"),
      reasonOf(state, "lose_unit_by_other_seat"),
      reasonOf(state, "lose_unit_without_unit"),
      reasonOf(state, "escape_by_other_seat"),
      reasonOf(state, "escape_off_path"),
    ]).toEqual([
      "box_marked",
      "invalid_choice",
      "not_your_turn",
      "invalid_choice",
      "not_your_turn",
      "invalid_choice",
    ]);
  });

  it("are rejected while the player chooses a unit to lose", () => {
    const state = stateWith({ kind: "lose_unit", by: 1 });
    expect([
      reasonOf(state, "box_already_marked"),
      reasonOf(state, "lose_unit_by_other_seat"),
      reasonOf(state, "lose_unit_without_unit"),
    ]).toEqual(["invalid_choice", "not_your_turn", "no_such_unit"]);
  });

  it("are rejected while the attacked player chooses an escape", () => {
    const state = {
      ...stateWith({ kind: "escape", by: 1, at: "1,0", paths: [["0,1"], ["1,-1"]] }),
      attackAwaitingEscape: {
        attack: { type: "attack", by: 2, from: "2,0", to: "1,0" },
        attackedSeat: 1,
        isUnitLossDue: false,
        isAttackerUnitLossDue: false,
      },
    } as const;
    expect([reasonOf(state, "escape_by_other_seat"), reasonOf(state, "escape_off_path")]).toEqual([
      "not_your_turn",
      "invalid_choice",
    ]);
  });

  it("take a card that is not in the row and learn a discovery on a card not held", () => {
    const state = stateWith(null);
    expect([reasonOf(state, "card_not_in_row"), reasonOf(state, "discovery_not_held")]).toEqual([
      "card_not_available",
      "discovery_not_held",
    ]);
  });

  it("give up a resource not held while a gain waits for room", () => {
    expect(
      reasonOf(stateWith({ kind: "make_room", by: 1, resource: "Idea" }), "make_room_not_held"),
    ).toBe("pool_full");
  });
});
