import type { SiteEnvelope } from "./SiteEnvelope";

export type AnswerCloseVoteIntent = SiteEnvelope & {
  readonly type: "answer_close_vote";
  readonly code: string;
  readonly answer: "yes" | "no";
};
