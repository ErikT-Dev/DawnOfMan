import type { ActionId } from "../shared/ActionId";

export type RematchState = {
  readonly sending: ActionId | null;
  readonly isAsked: boolean;
  readonly isCalledOff: boolean;
};
