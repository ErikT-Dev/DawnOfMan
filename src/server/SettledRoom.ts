import type { AccountId } from "./AccountId";
import type { StoredRoom } from "./StoredRoom";

export type SettledRoom = {
  readonly room: StoredRoom | null;
  readonly nextRemovalAt: number | null;
  readonly unanswering: ReadonlyArray<AccountId>;
};
