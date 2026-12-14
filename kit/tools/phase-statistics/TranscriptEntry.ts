import type { TokenUsage } from "./TokenUsage.ts";

export type TranscriptEntry = {
  readonly timestamp: number;
  readonly branch: string;
  readonly model: string;
  readonly messageId: string;
  readonly usage: TokenUsage | null;
  readonly isAfterOwnerWait: boolean;
};
