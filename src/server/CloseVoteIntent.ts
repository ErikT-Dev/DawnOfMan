import type { AnswerCloseVoteIntent } from "../shared/AnswerCloseVoteIntent";
import type { CallCloseVoteIntent } from "../shared/CallCloseVoteIntent";

export type CloseVoteIntent = CallCloseVoteIntent | AnswerCloseVoteIntent;
