import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { createStateFromGiven } from "../../rules/createStateFromGiven";
import type { PlayerCount } from "../../rules/PlayerCount";

const WRITE_STATE = "UPDATE saved_match SET state = json_set(state, '$.game', json(?))";

function lastTurn(players: PlayerCount): string {
  const state = createStateFromGiven({
    players,
    round: 30,
    turn: players,
    deckInPlay: 6,
    cardRow: [117, 121, 124],
    decks: { 6: [] },
    hexes: [
      { at: "1,0", hex: 12 },
      { at: "6,0", hex: 63 },
    ],
    tribes: {
      1: { units: [{ at: "1,0" }], food: 6, victoryPoints: 2 },
      2: { units: [{ at: "6,0" }], food: 6, victoryPoints: 5 },
    },
  });
  return JSON.stringify({ ...state, turnClock: { ...state.turnClock, runningSince: Date.now() } });
}

export async function giveLastTurn(id: string, players: PlayerCount = 2): Promise<void> {
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, (instance, { storage }) => {
    storage.sql.exec(WRITE_STATE, lastTurn(players));
  });
  await evictDurableObject(stub, { webSockets: "hibernate" });
}
