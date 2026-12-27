import type { BesideBox } from "./BesideBox";

type Size = {
  readonly width: number;
  readonly height: number;
};

type Place = {
  readonly left: number;
  readonly top: number;
  readonly width: number;
};

const LARGEST_WIDTH = 640;
const HEIGHT_PER_WIDTH = 136 / 200;
const GAP = 12;

export function largePicturePlace(beside: BesideBox, screen: Size): Place {
  const roomRight = screen.width - beside.right - 2 * GAP;
  const roomLeft = beside.left - 2 * GAP;
  const width = Math.floor(Math.min(LARGEST_WIDTH, Math.max(roomRight, roomLeft)));
  const height = width * HEIGHT_PER_WIDTH;
  const centred = (beside.top + beside.bottom - height) / 2;
  return {
    left: roomRight >= roomLeft ? beside.right + GAP : beside.left - GAP - width,
    top: Math.round(Math.max(GAP, Math.min(centred, screen.height - height - GAP))),
    width,
  };
}
