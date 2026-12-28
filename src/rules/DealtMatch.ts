import type { MatchStart } from "./MatchStart";

export type DealtMatch = MatchStart & {
  readonly openingSeed: number;
};
