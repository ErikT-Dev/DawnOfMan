import type { FreeMove } from "./FreeMove";
import type { HexKey } from "./HexKey";
import type { PlentyExtra } from "./PlentyExtra";

export type EventHints = {
  readonly freeMoves: ReadonlyArray<FreeMove>;
  readonly plentyExtras: ReadonlyArray<PlentyExtra>;
  readonly onInhospitable: ReadonlyArray<HexKey>;
};
