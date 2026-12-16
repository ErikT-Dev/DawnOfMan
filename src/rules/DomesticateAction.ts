import type { GameAction } from "./GameAction";

export type DomesticateAction = Extract<GameAction, { readonly type: "domesticate" }>;
