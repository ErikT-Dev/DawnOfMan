import type { GameRoomSteps } from "./GameRoomSteps";
import type { RoomSteps } from "./RoomSteps";

export function gameRoomStepsOf(steps: RoomSteps, code: string, isSending: boolean): GameRoomSteps {
  return {
    isSending,
    leaveRoom: () => void steps.leave(code),
    leaveMatch: () => void steps.leaveMatch(code),
    callCloseVote: () => void steps.callCloseVote(code),
    answerCloseVote: (answer) => void steps.answerCloseVote(code, answer),
  };
}
