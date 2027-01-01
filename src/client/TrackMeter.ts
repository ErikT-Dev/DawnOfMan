import type { TrackRow } from "./TrackRow";

export type TrackMeter = TrackRow & {
  readonly name: "Food" | "Health";
  readonly filled: number;
  readonly limit: number;
  readonly lost: number;
  readonly warning: string | null;
};
