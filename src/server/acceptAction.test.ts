import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { createMatch } from "../rules/createMatch";
import type { GameState } from "../rules/GameState";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import { acceptAction } from "./acceptAction";
import type { AccountId } from "../shared/AccountId";
import { createRoomMatch } from "./createRoomMatch";
import type { RoomMatch } from "./RoomMatch";

const ACCOUNT_ID_SCHEMA = v.pipe(v.string(), v.brand("AccountId"));
const START = createMatch(2, 1, 0).state;
const LOGGED_END_TURN = {
  actionId: v.parse(ACTION_ID_SCHEMA, "a1"),
  action: { type: "end_turn", by: 1, receivedAt: 0 },
} as const;

function account(name: string): AccountId {
  return v.parse(ACCOUNT_ID_SCHEMA, name);
}

function roomAt(state: GameState): RoomMatch {
  return createRoomMatch(state, [
    { seat: 1, account: account("ann") },
    { seat: 2, account: account("bob") },
  ]);
}

function withOnlyHiddenChanges(state: GameState): GameState {
  const faceDown = state.hexes.find((hex) => !hex.isFaceUp);
  return {
    ...state,
    hexes: state.hexes.map((hex) =>
      hex === faceDown ? { ...hex, land: hex.land === "Sea" ? "Forest" : "Sea" } : hex,
    ),
    decks: state.decks.map((deck) => [...deck].reverse()),
    eventDeck: [...state.eventDeck].reverse(),
  };
}

function versionsAfter(state: GameState): ReadonlyArray<readonly [number, number]> {
  const outcome = acceptAction(roomAt(START), LOGGED_END_TURN, state);
  return outcome.room.players.map(({ seat, stateVersion }) => [seat, stateVersion] as const);
}

describe("acceptAction", () => {
  it("leaves another player's state version unchanged when the action changes only what is hidden from every player", () => {
    const hidden = withOnlyHiddenChanges(START);
    expect(hidden.hexes).not.toEqual(START.hexes);
    expect(versionsAfter(hidden)).toEqual([
      [1, 2],
      [2, 1],
    ]);
  });

  it("raises every player's state version when the action changes what every player sees", () => {
    expect(versionsAfter({ ...START, turn: 2 })).toEqual([
      [1, 2],
      [2, 2],
    ]);
  });
});
