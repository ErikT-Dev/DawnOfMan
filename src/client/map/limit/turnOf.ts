import type { ScreenOffset } from "../ScreenOffset";

export function turnOf(from: ScreenOffset, over: ScreenOffset, to: ScreenOffset): number {
  return (over.x - from.x) * (to.y - from.y) - (over.y - from.y) * (to.x - from.x);
}
