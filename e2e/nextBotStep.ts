import { chooseBotIntent } from "../src/bots/chooseBotIntent";
import { apply } from "../src/rules/apply";
import type { Rng } from "../src/rules/Rng";
import { viewFor } from "../src/rules/viewFor";
import { acceptAction } from "../src/server/acceptAction";
import type { RoomMatch } from "../src/server/RoomMatch";
import type { RoomPlayer } from "../src/server/RoomPlayer";
import { seatToActOf } from "../src/server/seatToActOf";
import type { GameIntent } from "../src/shared/GameIntent";
import { newActionId } from "./newActionId";

const MOST_TRIES = 1000;

type BotStep = {
  readonly player: RoomPlayer;
  readonly intent: GameIntent;
  readonly room: RoomMatch;
};

export function nextBotStep(room: RoomMatch, random: Rng, now: number): BotStep {
  const seat = seatToActOf(room.state);
  const player = room.players.find((candidate) => candidate.seat === seat);
  if (player === undefined) {
    throw new Error("nobody is to act in the match");
  }
  const view = viewFor(room.state, player.seat, player.stateVersion);
  for (let tries = 0; tries < MOST_TRIES; tries += 1) {
    const intent = chooseBotIntent(view, random);
    const action = { ...intent, by: player.seat, receivedAt: now };
    const result = apply(room.state, action);
    if (result.ok) {
      const after = acceptAction(room, { actionId: newActionId(), action }, result.value);
      return { player, intent, room: after.room };
    }
  }
  throw new Error("the bot found no action the match allows");
}
