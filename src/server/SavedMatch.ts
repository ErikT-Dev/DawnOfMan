import type { LoggedAction } from "./LoggedAction";
import type { MatchSetup } from "./MatchSetup";
import type { SavedRoomState } from "./SavedRoomState";

export type SavedMatch = {
  readonly schemaVersion: number;
  readonly seed: number;
  readonly setup: MatchSetup;
  readonly actionLog: ReadonlyArray<LoggedAction>;
  readonly state: SavedRoomState;
};
