import type { PlayerAction } from "./PlayerAction";

export type TurnAction = Exclude<PlayerAction, { readonly type: "change_order" | "undo" }>;
