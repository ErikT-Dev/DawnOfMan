import type { TribeResult } from "../rules/TribeResult";
import type { AccountId } from "./AccountId";

export type MatchRecord = {
  readonly startedAt: number;
  readonly endedAt: number;
  readonly playedMs: number;
  readonly rounds: number;
  readonly players: ReadonlyArray<TribeResult & { readonly account: AccountId }>;
};
