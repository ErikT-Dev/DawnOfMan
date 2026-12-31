import type { ExplanationSide } from "./ExplanationSide";
import type { TilePlace } from "./TilePlace";

export function explanationSideOf({ x, y }: TilePlace): ExplanationSide {
  return { across: x > 0 ? "left" : "right", down: y > 0 ? "above" : "below" };
}
