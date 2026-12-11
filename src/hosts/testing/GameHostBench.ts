import type { GameHost } from "../../shared/GameHost";
import type { ServerMessage } from "../../shared/ServerMessage";

export type GameHostBench = {
  readonly host: GameHost;
  readonly connect: () => void;
  readonly deliver: (message: ServerMessage) => void;
  readonly sentMessages: () => ReadonlyArray<unknown>;
};
