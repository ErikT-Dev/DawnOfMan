import type { MessageEnvelope } from "./MessageEnvelope";

export type ResyncMessage = MessageEnvelope & {
  readonly type: "resync";
};
