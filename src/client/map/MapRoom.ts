import type { ScreenOffset } from "./ScreenOffset";

export type MapRoom = {
  readonly width: number;
  readonly height: number;
  readonly offset: ScreenOffset;
};
