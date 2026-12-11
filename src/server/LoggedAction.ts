import type { GameAction } from "../rules/GameAction";
import type { ActionId } from "../shared/ActionId";

export type LoggedAction = {
  readonly actionId: ActionId;
  readonly action: GameAction;
};
