import type { CloseMatchAction } from "./CloseMatchAction";
import type { PlayerAction } from "./PlayerAction";
import type { TimeOutAction } from "./TimeOutAction";

export type GameAction = PlayerAction | TimeOutAction | CloseMatchAction;
