import { evictDurableObject, runInDurableObject } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { createStateFromGiven } from "../../rules/createStateFromGiven";
import { playersIn } from "./playersIn";
import { roomIdOf } from "./roomIdOf";
import { roomOfReply } from "./roomOfReply";
import { sendAs } from "./sendAs";
import { waitingRoom } from "./waitingRoom";

type LastTurn = {
  readonly id: string;
  readonly code: string;
  readonly names: readonly [string, string];
  readonly tokens: readonly [string, string];
};

const WRITE_STATE = "UPDATE saved_match SET state = json_set(state, '$.game', json(?))";

function lastTurn(): string {
  const state = createStateFromGiven({
    round: 30,
    turn: 2,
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

export async function matchInItsLastTurn(first: string, second: string): Promise<LastTurn> {
  const [firstToken = "", secondToken = ""] = await waitingRoom(2, [first, second]);
  const { code } = roomOfReply((await sendAs(firstToken, "open_site")).reply);
  await sendAs(firstToken, "answer_start", { answer: "yes" });
  await sendAs(secondToken, "answer_start", { answer: "yes" });
  const id = await roomIdOf(code);
  const stub = env.ROOMS.getByName(id);
  await runInDurableObject(stub, (instance, { storage }) => {
    storage.sql.exec(WRITE_STATE, lastTurn());
  });
  await evictDurableObject(stub);
  return (await playersIn(code))[0] === first
    ? { id, code, names: [first, second], tokens: [firstToken, secondToken] }
    : { id, code, names: [second, first], tokens: [secondToken, firstToken] };
}
