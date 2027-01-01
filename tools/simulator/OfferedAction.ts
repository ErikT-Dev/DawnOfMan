import type { ActionCheck } from "../../src/shared/ActionCheck.ts";
import type { GameIntent } from "../../src/shared/GameIntent.ts";

export type OfferedAction = {
  readonly name: string;
  readonly check: ActionCheck;
  readonly intents: ReadonlyArray<GameIntent>;
};
