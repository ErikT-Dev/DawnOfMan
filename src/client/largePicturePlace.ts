import type { BesideBox } from "./BesideBox";

type Screen = {
  readonly width: number;
  readonly height: number;
  readonly scale: number;
};

type Place = {
  readonly left: number;
  readonly top: number;
  readonly width: number;
};

const LARGEST_WIDTH = 640;
const HEIGHT_PER_WIDTH = 136 / 200;
const GAP = 12;

export function largePicturePlace(beside: BesideBox, screen: Screen): Place {
  const right = beside.right / screen.scale;
  const left = beside.left / screen.scale;
  const middle = (beside.top + beside.bottom) / 2 / screen.scale;
  const roomRight = screen.width / screen.scale - right - 2 * GAP;
  const roomLeft = left - 2 * GAP;
  const width = Math.floor(Math.min(LARGEST_WIDTH, Math.max(roomRight, roomLeft)));
  const height = width * HEIGHT_PER_WIDTH;
  const lowest = screen.height / screen.scale - height - GAP;
  return {
    left: roomRight >= roomLeft ? right + GAP : left - GAP - width,
    top: Math.round(Math.max(GAP, Math.min(middle - height / 2, lowest))),
    width,
  };
}
