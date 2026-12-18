import type { HexKey } from "./HexKey";
import type { Tradition } from "./Tradition";

export type AdoptTraditionIntent = {
  readonly type: "adopt_tradition";
  readonly tradition: Tradition;
  readonly at?: HexKey;
};
