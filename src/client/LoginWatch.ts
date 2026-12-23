import type { SessionToken } from "../shared/SessionToken";

export type LoginWatch = {
  readonly endLogin: (token: SessionToken) => Promise<void>;
  readonly checkLogin: (token: SessionToken) => Promise<void>;
};
