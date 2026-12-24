import type { ReasonCode } from "../shared/ReasonCode";

export type ShownChatRefusal = {
  readonly reason: ReasonCode;
  readonly canSendAgainAt: number | null;
};
