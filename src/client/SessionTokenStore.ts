import type { SessionToken } from "../shared/SessionToken";

export type SessionTokenStore = {
  readonly read: () => SessionToken | null;
  readonly save: (token: SessionToken) => void;
  readonly forget: () => void;
};
