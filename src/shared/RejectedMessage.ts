import type { ActionId } from "./ActionId";
import type { ReasonCode } from "./ReasonCode";

export type RejectedMessage = {
  readonly type: "rejected";
  readonly protocolVersion: number;
  readonly actionId: ActionId | null;
  readonly reason: ReasonCode;
};
