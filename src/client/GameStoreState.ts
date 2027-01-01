import type { ConnectionStatus } from "../shared/ConnectionStatus";
import type { PlayerView } from "../shared/PlayerView";
import type { PendingAction } from "./PendingAction";
import type { RematchState } from "./RematchState";
import type { ShownRejection } from "./ShownRejection";

export type GameStoreState = {
  readonly view: PlayerView | null;
  readonly connection: ConnectionStatus;
  readonly pending: ReadonlyArray<PendingAction>;
  readonly isViewAwaited: boolean;
  readonly acceptedOrder: ReadonlyArray<number> | null;
  readonly rejection: ShownRejection | null;
  readonly rematch: RematchState;
  readonly clockOffsetMs: number;
  readonly matchNumber: number;
};
