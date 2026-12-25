import type { SavedGameView } from "./SavedGameView";

export type SavedGamesMessage = {
  readonly type: "saved_games";
  readonly protocolVersion: number;
  readonly games: ReadonlyArray<SavedGameView>;
};
