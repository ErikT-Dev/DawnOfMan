import type { SessionToken } from "./SessionToken";

export type SiteEnvelope = {
  readonly protocolVersion: number;
  readonly token?: SessionToken;
};
