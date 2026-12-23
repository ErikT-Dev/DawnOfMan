import type { ActionId } from "../shared/ActionId";
import type { SessionToken } from "../shared/SessionToken";
import type { ReconnectingSocketOptions } from "./ReconnectingSocketOptions";

export type RemoteGameHostOptions = Pick<
  ReconnectingSocketOptions,
  "openSocket" | "scheduleRetry"
> & {
  readonly roomUrl: string;
  readonly token: SessionToken;
  readonly newActionId: () => ActionId;
};
