import type { PointerEvent, WheelEvent } from "react";

export type MapPointerHandlers = {
  readonly onWheel: (event: WheelEvent<HTMLElement>) => void;
  readonly onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerUp: () => void;
  readonly onPointerLeave: () => void;
  readonly onKeyDown: () => void;
};
