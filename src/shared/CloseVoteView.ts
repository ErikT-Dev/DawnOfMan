export type CloseVoteView = {
  readonly calledBy: string;
  readonly askedCount: number;
  readonly yesCount: number;
  readonly endsAt: number;
  readonly mustAnswer: boolean;
};
