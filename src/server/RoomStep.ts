import type { RemovedPlayer } from "./RemovedPlayer";

export type RoomStep =
  | { readonly kind: "settled"; readonly nextChangeAt: number | null }
  | { readonly kind: "changed"; readonly removed: ReadonlyArray<RemovedPlayer> };
