import type { UNDO_STOP_REASONS } from "./UNDO_STOP_REASONS";

export type UndoStopReason = (typeof UNDO_STOP_REASONS)[number];
