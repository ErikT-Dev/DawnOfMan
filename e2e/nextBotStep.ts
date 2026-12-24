import { chooseBotIntent } from "../src/bots/chooseBotIntent";
import { apply } from "../src/rules/apply";
import type { GameState } from "../src/rules/GameState";
import type { Rng } from "../src/rules/Rng";
import { viewFor } from "../src/rules/viewFor";
import { acceptAction } from "../src/server/acceptAction";
import type { RoomMatch } from "../src/server/RoomMatch";
import { seatToActOf } from "../src/server/seatToActOf";
import type { GameIntent } from "../src/shared/GameIntent";
import type { BotStep } from "./BotStep";
import { newActionId } from "./newActionId";

const MOST_TRIES = 1000;
const TRIES_BEFORE_ENDING_THE_TURN = 20;
const END_TURN: GameIntent = { type: "end_turn" };

type BotRules = {
  readonly random: Rng;
  readonly now: number;
  readonly isAllowed: (state: GameState) => boolean;
};

export function nextBotStep(room: RoomMatch, { random, now, isAllowed }: BotRules): BotStep {
  const seat = seatToActOf(room.state);
  const player = room.players.find((candidate) => candidate.seat === seat);
  if (player === undefined) {
    throw new Error("nobody is to act in the match");
  }
  const view = viewFor(room.state, player.seat, player.stateVersion);
  for (let tries = 1; tries <= MOST_TRIES; tries += 1) {
    const shouldEndTurn = tries % TRIES_BEFORE_ENDING_THE_TURN === 0;
    const intent = shouldEndTurn ? END_TURN : chooseBotIntent(view, random);
    const action = { ...intent, by: player.seat, receivedAt: now };
    const result = apply(room.state, action);
    if (result.ok && isAllowed(result.value)) {
      const after = acceptAction(room, { actionId: newActionId(), action }, result.value);
      return { before: room, player, intent, room: after.room };
    }
  }
  throw new Error("the bot found no action the match allows");
}
