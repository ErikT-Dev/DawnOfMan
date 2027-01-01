import type { ActionCheck } from "./ActionCheck";
import type { Tradition } from "./Tradition";

export type TraditionCheck = {
  readonly tradition: Tradition;
  readonly check: ActionCheck;
};
