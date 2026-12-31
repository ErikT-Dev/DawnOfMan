import type { ScreenOffset } from "../ScreenOffset";
import type { ScreenSize } from "../ScreenSize";

export type ShownMap = {
  readonly outline: ReadonlyArray<ScreenOffset>;
  readonly scale: number;
  readonly room: ScreenSize;
};
