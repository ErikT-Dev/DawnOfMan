import type { BesideBox } from "./BesideBox";
import type { ScaledScreen } from "./ScaledScreen";

type TooltipPlace = {
  readonly left: number;
  readonly maxWidth: number;
} & ({ readonly bottom: number } | { readonly top: number });

const MAX_WIDTH = 280;
const GAP = 6;
const EDGE = 8;
const ROOM_FOR_A_TOOLTIP = 90;

export function tooltipPlace(beside: BesideBox, screen: ScaledScreen): TooltipPlace {
  const width = screen.width / screen.scale;
  const top = beside.top / screen.scale;
  const middle = (beside.left + beside.right) / 2 / screen.scale;
  const nearestToEdge = EDGE + MAX_WIDTH / 2;
  const left = Math.max(nearestToEdge, Math.min(middle, width - nearestToEdge));
  const isRoomAbove = top >= ROOM_FOR_A_TOOLTIP;
  return {
    left,
    maxWidth: MAX_WIDTH,
    ...(isRoomAbove
      ? { bottom: screen.height / screen.scale - top + GAP }
      : { top: beside.bottom / screen.scale + GAP }),
  };
}
