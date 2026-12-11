import type { EndTurnIntent } from "./EndTurnIntent";
import type { MoveIntent } from "./MoveIntent";

export type GameIntent = MoveIntent | EndTurnIntent;
