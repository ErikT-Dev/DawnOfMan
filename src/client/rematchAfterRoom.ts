import type { RoomView } from "../shared/RoomView";
import type { RematchState } from "./RematchState";

export function rematchAfterRoom(
  rematch: RematchState,
  { state, rematchQuestionEndsAt }: RoomView,
): RematchState {
  const isAsked = rematchQuestionEndsAt !== null;
  return {
    ...rematch,
    isAsked,
    isCalledOff: state === "ended" && !isAsked && (rematch.isAsked || rematch.isCalledOff),
  };
}
