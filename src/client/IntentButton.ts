import type { GameIntent } from "../shared/GameIntent";

export type IntentButton = {
  readonly name: string;
  readonly intent: GameIntent;
};
