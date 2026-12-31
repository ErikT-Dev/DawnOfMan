import type { TrackRow } from "./TrackRow";

export type TrackBox = TrackRow & {
  readonly width: "half" | "full";
};
