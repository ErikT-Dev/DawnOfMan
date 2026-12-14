import type { HexKey } from "../shared/HexKey";
import type { Seat } from "../shared/Seat";

export type GivenHex = {
  readonly at: HexKey;
  readonly hex: number;
  readonly faceDown?: boolean;
  readonly exhaustedBy?: Seat;
  readonly isRecovered?: boolean;
};
