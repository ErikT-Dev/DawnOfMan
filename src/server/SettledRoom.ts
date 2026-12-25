import type { RemovedPlayer } from "./RemovedPlayer";
import type { StoredRoom } from "./StoredRoom";

export type SettledRoom = {
  readonly room: StoredRoom | null;
  readonly nextChangeAt: number | null;
  readonly hasMatchClosed: boolean;
  readonly removed: ReadonlyArray<RemovedPlayer>;
};
