import type { PaintedPlace } from "../paintings/PaintedPlace";

export type PlacedEventPart = {
  readonly painting: string;
  readonly place: PaintedPlace;
  readonly isMirrored: boolean;
};
