import type { ReasonCode } from "../shared/ReasonCode";
import type { Result } from "../shared/Result";
import type { MakeRoomChoice } from "../shared/MakeRoomChoice";
import { changeTribe } from "./changeTribe";
import { gainResource } from "./gainResource";
import type { GameState } from "./GameState";
import type { MakeRoomAction } from "./MakeRoomAction";

export function answerMakeRoom(
  state: GameState,
  choice: MakeRoomChoice,
  action: MakeRoomAction,
): Result<GameState, ReasonCode> {
  const answered = changeTribe(state, action.by, (tribe) =>
    gainResource(tribe, choice.resource, action.makeRoom),
  );
  return answered.ok ? { ok: true, value: { ...answered.value, waitingChoice: null } } : answered;
}
