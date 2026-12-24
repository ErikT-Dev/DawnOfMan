import * as v from "valibot";
import { chooseBotIntent } from "../bots/chooseBotIntent";
import { apply } from "../rules/apply";
import type { Rng } from "../rules/Rng";
import { sharedViewOf } from "../rules/sharedViewOf";
import { viewFor } from "../rules/viewFor";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { GameIntent } from "../shared/GameIntent";
import { SERVER_ACTION_ID_PREFIX } from "../shared/SERVER_ACTION_ID_PREFIX";
import { acceptAction } from "./acceptAction";
import { botToActIn } from "./botToActIn";
import type { RoomMatch } from "./RoomMatch";
import type { RoomMessageOutcome } from "./RoomMessageOutcome";

const MOST_TRIES_PER_ACTION = 10;

type BotMoment = { readonly now: number; readonly random: Rng };

function nextBotAction(room: RoomMatch, { now, random }: BotMoment): RoomMessageOutcome | null {
  const bot = botToActIn(room);
  if (bot === null) {
    return null;
  }
  const { seat, stateVersion } = bot;
  const { state, awaySeats } = room;
  const view = viewFor(state, seat, stateVersion, sharedViewOf(state, awaySeats));
  for (let tries = 0; tries <= MOST_TRIES_PER_ACTION; tries += 1) {
    const intent: GameIntent =
      tries < MOST_TRIES_PER_ACTION ? chooseBotIntent(view, random) : { type: "end_turn" };
    const action = { ...intent, by: seat, receivedAt: now };
    const result = apply(state, action);
    if (result.ok) {
      const id = `${SERVER_ACTION_ID_PREFIX}bot-${String(seat)}-${String(stateVersion)}`;
      return acceptAction(room, { actionId: v.parse(ACTION_ID_SCHEMA, id), action }, result.value);
    }
  }
  return null;
}

export function makeBotActions(
  room: RoomMatch,
  moment: BotMoment,
  atMost: number,
): ReadonlyArray<RoomMessageOutcome> {
  let made: ReadonlyArray<RoomMessageOutcome> = [];
  let next = nextBotAction(room, moment);
  while (next !== null) {
    made = [...made, next];
    next = made.length < atMost ? nextBotAction(next.room, moment) : null;
  }
  return made;
}
