import type { SiteEnvelope } from "./SiteEnvelope";

export type AnswerStartIntent = SiteEnvelope & {
  readonly type: "answer_start";
  readonly answer: "yes" | "no";
};
