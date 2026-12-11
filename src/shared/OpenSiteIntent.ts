import type { MessageEnvelope } from "./MessageEnvelope";

export type OpenSiteIntent = MessageEnvelope & {
  readonly type: "open_site";
};
