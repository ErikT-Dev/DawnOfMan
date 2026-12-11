import type { ActionId } from "./ActionId";
import type { GameHostListener } from "./GameHostListener";
import type { GameIntent } from "./GameIntent";

export type GameHost = {
  readonly sendIntent: (intent: GameIntent) => ActionId;
  readonly requestResync: () => void;
  readonly subscribe: (listener: GameHostListener) => () => void;
  readonly close: () => void;
};
