import type { SiteEnvelope } from "./SiteEnvelope";

export type CallCloseVoteIntent = SiteEnvelope & {
  readonly type: "call_close_vote";
  readonly code: string;
};
