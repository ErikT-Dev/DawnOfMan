import type { SessionToken } from "../shared/SessionToken";
import type { AccountId } from "../shared/AccountId";

export type ConnectionAttachment = {
  readonly account: AccountId;
  readonly token: SessionToken;
  readonly hasMaintenancePass: boolean;
  readonly rejectedAt: ReadonlyArray<number>;
  readonly mutedAt: number | null;
  readonly rematchAskedAt: number | null;
};
