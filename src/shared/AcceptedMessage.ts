import type { ActionId } from "./ActionId";

export type AcceptedMessage = {
  readonly type: "accepted";
  readonly protocolVersion: number;
  readonly actionId: ActionId;
};
