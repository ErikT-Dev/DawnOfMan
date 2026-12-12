import type { EndTurnIntent } from "./EndTurnIntent";
import type { MoveIntent } from "./MoveIntent";
import type { ScoutIntent } from "./ScoutIntent";

export type GameIntent = MoveIntent | ScoutIntent | EndTurnIntent;
