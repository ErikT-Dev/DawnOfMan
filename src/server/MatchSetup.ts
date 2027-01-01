import type { RoomSeat } from "./RoomSeat";

export type MatchSetup = {
  readonly seats: ReadonlyArray<RoomSeat>;
  readonly startedAt: number;
  readonly clockScale: number;
  readonly migratedFrom?: number;
};
