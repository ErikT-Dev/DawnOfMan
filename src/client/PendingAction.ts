import type { ActionId } from "../shared/ActionId";
import type { GameIntent } from "../shared/GameIntent";

export type PendingAction = {
  readonly actionId: ActionId;
  readonly intent: GameIntent;
  readonly stateVersion: number | null;
};
