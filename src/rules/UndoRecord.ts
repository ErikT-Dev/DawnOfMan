import type { UndoStep } from "./UndoStep";
import type { UndoStopReason } from "./UndoStopReason";

export type UndoRecord = {
  readonly steps: ReadonlyArray<UndoStep>;
  readonly stopReason: UndoStopReason | null;
  readonly takenBackCount: number;
};
