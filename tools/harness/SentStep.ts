import type { GameStep } from "./GameStep.ts";

export type SentStep = Omit<GameStep, "action"> & {
  readonly action: Exclude<GameStep["action"], "scout">;
};
