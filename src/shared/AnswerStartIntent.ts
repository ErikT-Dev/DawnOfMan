import type { MessageEnvelope } from "./MessageEnvelope";

export type AnswerStartIntent = MessageEnvelope & {
  readonly type: "answer_start";
  readonly answer: "yes" | "no";
};
