import type { AccountId } from "./AccountId";

export type ChatMessageView = {
  readonly id: number;
  readonly from: number;
  readonly account: AccountId;
  readonly username: string;
  readonly text: string;
  readonly sentAt: number;
};
