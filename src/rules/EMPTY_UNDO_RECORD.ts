import type { UndoRecord } from "./UndoRecord";

export const EMPTY_UNDO_RECORD: UndoRecord = { steps: [], stopReason: null, takenBackCount: 0 };
