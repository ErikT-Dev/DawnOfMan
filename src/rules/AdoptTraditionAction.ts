import type { GameAction } from "./GameAction";

export type AdoptTraditionAction = Extract<GameAction, { readonly type: "adopt_tradition" }>;
