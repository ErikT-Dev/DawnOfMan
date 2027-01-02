import type { GameAction } from "../../src/rules/GameAction.ts";
import type { CardTally } from "./CardTally.ts";
import type { ActionTally } from "./ActionTally.ts";
import type { MatchFailure } from "./MatchFailure.ts";
import type { TimeTally } from "./TimeTally.ts";

export type SimulatedMatch = {
  readonly failures: ReadonlyArray<MatchFailure>;
  readonly steps: number;
  readonly roundsCompleted: number;
  readonly roundsPlayed: number;
  readonly hasEnded: boolean;
  readonly accepted: number;
  readonly rejected: number;
  readonly messagesSent: number;
  readonly connects: number;
  readonly mostRowsWrittenPerAction: number;
  readonly largestStateRowBytes: number;
  readonly savedMatchBytes: number;
  readonly actionMilliseconds: ReadonlyArray<number>;
  readonly tally: ActionTally;
  readonly cardTally: CardTally;
  readonly timeTally: TimeTally;
  readonly typesTakenBack: ReadonlyArray<GameAction["type"]>;
};
