import { hexCentre } from "../../hexCentre";
import { CAMERA_TILT } from "../CAMERA_TILT";
import type { ScreenOffset } from "../ScreenOffset";
import type { ScreenSize } from "../ScreenSize";
import { TILE_HALF_SIZE } from "../TILE_HALF_SIZE";
import { CORNER_TILES } from "./CORNER_TILES";
import { hullOf } from "./hullOf";
import { MOST_OUTSIDE_SHARE } from "./MOST_OUTSIDE_SHARE";
import { outsideShareOf } from "./outsideShareOf";

type Places = ReadonlyArray<ScreenOffset>;

type ShownMap = {
  readonly outline: Places;
  readonly scale: number;
  readonly room: ScreenSize;
};

const MIDDLE: ScreenOffset = { x: 0, y: 0 };
const DIRECTIONS_IN_A_QUARTER = 24;
const HALVINGS = 16;
const QUARTER = Array.from(
  Array(DIRECTIONS_IN_A_QUARTER + 1).keys(),
  (step) => (step / DIRECTIONS_IN_A_QUARTER) * (Math.PI / 2),
);

function farthestPanTowards(direction: number, { outline, room }: ShownMap): ScreenOffset {
  function panAt(distance: number): ScreenOffset {
    return { x: distance * Math.cos(direction), y: distance * Math.sin(direction) };
  }
  const mapReach = Math.max(...outline.map(({ x, y }) => Math.hypot(x, y)));
  const { allowed } = Array.from(Array(HALVINGS).keys()).reduce(
    (range) => {
      const between = (range.allowed + range.refused) / 2;
      const isAllowed = outsideShareOf(outline, panAt(between), room) <= MOST_OUTSIDE_SHARE;
      return isAllowed ? { ...range, allowed: between } : { ...range, refused: between };
    },
    { allowed: 0, refused: mapReach + Math.hypot(room.width, room.height) },
  );
  return panAt(allowed);
}

function pansShowingCornerTiles({ scale, room }: ShownMap): Places {
  return CORNER_TILES.map((at) => {
    const [x, z] = hexCentre(at);
    return {
      x: Math.max(0, Math.abs(x) * scale - Math.max(0, room.width / 2 - TILE_HALF_SIZE.x * scale)),
      y: Math.max(
        0,
        Math.abs(z) * scale * Math.cos(CAMERA_TILT) - Math.max(0, room.height / 2 - scale),
      ),
    };
  });
}

function onEverySide({ x, y }: ScreenOffset): Places {
  return [
    { x, y },
    { x: -x, y },
    { x, y: -y },
    { x: -x, y: -y },
  ];
}

export function allowedPansOf(map: ShownMap): Places {
  const isMiddleAllowed = outsideShareOf(map.outline, MIDDLE, map.room) <= MOST_OUTSIDE_SHARE;
  const farthest = isMiddleAllowed
    ? QUARTER.map((direction) => farthestPanTowards(direction, map))
    : [];
  return hullOf([...farthest, ...pansShowingCornerTiles(map)].flatMap(onEverySide));
}
