import type { ReactElement } from "react";
import type { RoomView } from "../shared/RoomView";
import { CloseVoteQuestion } from "./CloseVoteQuestion";
import type { GameRoomSteps } from "./GameRoomSteps";

type Props = {
  readonly room: RoomView;
  readonly clockOffsetMs: number;
  readonly steps: GameRoomSteps;
};

export function OpenCloseVote({ room, clockOffsetMs, steps }: Props): ReactElement | null {
  const { closeVote, players } = room;
  return closeVote === null ? null : (
    <CloseVoteQuestion
      vote={closeVote}
      isCaller={players.some(({ isYou, username }) => isYou && username === closeVote.calledBy)}
      clockOffsetMs={clockOffsetMs}
      steps={steps}
    />
  );
}
