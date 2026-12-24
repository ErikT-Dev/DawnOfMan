import type { RoomView } from "../shared/RoomView";
import { isSavedGameRoom } from "./isSavedGameRoom";

function waitingText({ size, players }: RoomView): string {
  const missing = size - players.length;
  return missing === 1
    ? "Waiting for 1 more player."
    : `Waiting for ${String(missing)} more players.`;
}

export function startQuestionText(room: RoomView): string {
  if (room.startQuestionEndsAt === null) {
    return waitingText(room);
  }
  if (room.players.every(({ hasAccepted }) => hasAccepted)) {
    return isSavedGameRoom(room)
      ? "Everyone has accepted. The match goes on."
      : "Everyone has accepted. The match is starting.";
  }
  if (room.players.some(({ isYou, hasAccepted }) => isYou && hasAccepted)) {
    return "You have accepted. Waiting for the others to accept.";
  }
  return isSavedGameRoom(room)
    ? "Everyone is here. Accept to go on with the match."
    : "The room is full. Accept to start the match.";
}
