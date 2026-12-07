import type { HexPosition } from "./HexPosition.ts";

export type StartLayout = {
  readonly players: number;
  readonly seats: ReadonlyArray<ReadonlyArray<HexPosition>>;
};
