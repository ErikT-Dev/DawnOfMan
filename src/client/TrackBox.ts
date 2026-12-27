import type { TrackRow } from "./TrackRow";

export type TrackBox = TrackRow & {
  readonly width: "third" | "half" | "twoThirds" | "full";
};
