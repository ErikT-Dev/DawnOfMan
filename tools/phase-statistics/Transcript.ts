import type { TranscriptEntry } from "./TranscriptEntry.ts";

export type Transcript = {
  readonly isHelper: boolean;
  readonly entries: readonly TranscriptEntry[];
};
