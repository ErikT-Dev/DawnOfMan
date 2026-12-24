import type { RoomView } from "../shared/RoomView";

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
    return "Everyone has accepted. The match is starting.";
  }
  return room.players.some(({ isYou, hasAccepted }) => isYou && hasAccepted)
    ? "You have accepted. Waiting for the others to accept."
    : "The room is full. Accept to start the match.";
}
