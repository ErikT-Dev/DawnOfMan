import { contrastBetween } from "./contrastBetween";
import type { PlayerIcon } from "./PlayerIcon";

const LEAST_ICON_CONTRAST = 3;

export function hasEnoughIconContrast({
  color,
  background,
}: Pick<PlayerIcon, "color" | "background">): boolean {
  return contrastBetween(color, background) >= LEAST_ICON_CONTRAST;
}
