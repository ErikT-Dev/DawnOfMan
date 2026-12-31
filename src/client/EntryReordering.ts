import type { PointerEvent } from "react";

export type EntryReordering = {
  readonly liftedId: number | null;
  readonly waitingId: number | null;
  readonly press: (id: number, event: PointerEvent<HTMLButtonElement>) => void;
  readonly wasDragged: () => boolean;
  readonly step: (id: number, by: -1 | 1) => void;
  readonly finish: () => void;
};
