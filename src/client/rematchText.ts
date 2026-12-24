import type { RoomView } from "../shared/RoomView";

export const FEWEST_REMATCH_PLAYERS = 2;

export function rematchText(room: RoomView, isCalledOff: boolean): string {
  if (room.rematchQuestionEndsAt !== null) {
    return room.players.some(({ isYou, hasAccepted }) => isYou && hasAccepted)
      ? "You have accepted. Waiting for the others to accept."
      : "Play again? If everyone here accepts, a new match starts on a new island.";
  }
  if (room.players.length < FEWEST_REMATCH_PLAYERS) {
    return "A rematch needs at least 2 players in the room.";
  }
  return isCalledOff
    ? "No rematch started: not everyone in the room accepted."
    : "Play again with the players in this room, on a new island.";
}
