import type { GameAction } from "./GameAction";

export type ReceiveSpiritGuidanceAction = Extract<GameAction, { readonly type: "receive_spirit_guidance" }>;
