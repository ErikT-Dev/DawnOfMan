import type { CardTally } from "./CardTally.ts";
import type { CombatTally } from "./CombatTally.ts";
import type { MatchFailure } from "./MatchFailure.ts";

export type SimulatedMatch = {
  readonly failures: ReadonlyArray<MatchFailure>;
  readonly steps: number;
  readonly roundsCompleted: number;
  readonly hasEnded: boolean;
  readonly accepted: number;
  readonly rejected: number;
  readonly messagesSent: number;
  readonly connects: number;
  readonly mostRowsWrittenPerAction: number;
  readonly largestStateRowBytes: number;
  readonly savedMatchBytes: number;
  readonly actionMilliseconds: ReadonlyArray<number>;
  readonly tally: CombatTally;
  readonly cardTally: CardTally;
};
