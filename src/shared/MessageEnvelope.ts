import type { SessionToken } from "./SessionToken";

export type MessageEnvelope = {
  readonly protocolVersion: number;
  readonly token: SessionToken;
};
