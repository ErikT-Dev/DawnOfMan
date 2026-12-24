import type { CloseMatchAction } from "./CloseMatchAction";
import type { ContinueMatchAction } from "./ContinueMatchAction";
import type { PlayerAction } from "./PlayerAction";
import type { TimeOutAction } from "./TimeOutAction";

export type GameAction = PlayerAction | TimeOutAction | CloseMatchAction | ContinueMatchAction;
