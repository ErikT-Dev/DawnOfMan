import { useMemo } from "react";
import type { MapCameraControl } from "./MapCameraControl";

export function useUnlessDragged<Value>(
  { unlessDragged }: MapCameraControl,
  action: (value: Value) => void,
): (value: Value) => void {
  return useMemo(() => unlessDragged(action), [unlessDragged, action]);
}
