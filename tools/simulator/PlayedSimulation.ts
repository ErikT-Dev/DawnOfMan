import type { PlayedMatch } from "./PlayedMatch.ts";

export type PlayedSimulation = {
  readonly session: PlayedMatch;
  readonly toEnd: ReadonlyArray<PlayedMatch>;
  readonly matches: ReadonlyArray<PlayedMatch>;
  readonly roundLimit: number;
};
