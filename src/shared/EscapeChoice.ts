import type { HexKey } from "./HexKey";
import type { Seat } from "./Seat";

export type EscapeChoice = {
  readonly kind: "escape";
  readonly by: Seat;
  readonly at: HexKey;
  readonly paths: ReadonlyArray<ReadonlyArray<HexKey>>;
};
