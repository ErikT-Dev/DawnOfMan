import type { GameState } from "../src/rules/GameState";
import type { BotStep } from "./BotStep";

export type MatchMoment<Found> = {
  readonly find: (next: BotStep) => Found | null;
  readonly staysPossible: (state: GameState) => boolean;
  readonly mostSteps: number;
};
