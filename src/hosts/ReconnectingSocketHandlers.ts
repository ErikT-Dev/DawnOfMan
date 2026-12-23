import type { ConnectionLoss } from "./ConnectionLoss";

export type ReconnectingSocketHandlers = {
  readonly onOpen: () => void;
  readonly onMessage: (text: string) => void;
  readonly onClose: (loss: ConnectionLoss) => void;
};
