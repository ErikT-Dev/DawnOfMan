import type { ActionId } from "./ActionId";
import type { MessageEnvelope } from "./MessageEnvelope";

export type ActionEnvelope = MessageEnvelope & {
  readonly actionId: ActionId;
  readonly stateVersion: number;
};
