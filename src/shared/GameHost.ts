import type { ActionId } from "./ActionId";
import type { ChatIntent } from "./ChatIntent";
import type { GameHostListener } from "./GameHostListener";
import type { GameIntent } from "./GameIntent";
import type { RematchIntent } from "./RematchIntent";

export type GameHost = {
  readonly sendIntent: (intent: GameIntent) => ActionId;
  readonly sendRematchIntent: (intent: RematchIntent) => ActionId;
  readonly sendChatIntent: (intent: ChatIntent) => ActionId;
  readonly requestResync: () => void;
  readonly subscribe: (listener: GameHostListener) => () => void;
  readonly close: () => void;
};
