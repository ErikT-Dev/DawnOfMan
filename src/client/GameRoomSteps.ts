export type GameRoomSteps = {
  readonly isSending: boolean;
  readonly leaveRoom: () => void;
  readonly leaveMatch: () => void;
  readonly callCloseVote: () => void;
  readonly answerCloseVote: (answer: "yes" | "no") => void;
};
