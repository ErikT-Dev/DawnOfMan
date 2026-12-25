import type { AccountId } from "../shared/AccountId";
import type { StoredRoom } from "./StoredRoom";

export type SettledRoom = {
  readonly room: StoredRoom | null;
  readonly nextChangeAt: number | null;
  readonly hasMatchClosed: boolean;
  readonly unanswering: ReadonlyArray<AccountId>;
};
