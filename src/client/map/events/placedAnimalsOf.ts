import type { PaintedPlace } from "../paintings/PaintedPlace";
import type { AnimalGroup } from "./AnimalGroup";
import type { EventRoom } from "./EventRoom";
import type { PlacedEventPart } from "./PlacedEventPart";

type GroupPart = keyof AnimalGroup;

const FROM_BACK_TO_FRONT = ["bird", "deer", "small"] as const satisfies ReadonlyArray<GroupPart>;
const FEET_BEHIND_THE_BOARD: Readonly<Record<GroupPart, number>> = {
  bird: -93,
  deer: -29,
  small: -35,
};
const BESIDE_THE_BOARD: Readonly<Record<GroupPart, PaintedPlace>> = {
  bird: { right: 124, down: 36, size: 0.95 },
  deer: { right: -112, down: 84, size: 0.7 },
  small: { right: 106, down: 86, size: 0.7 },
};
const ON_ONE_SIDE: Readonly<Record<GroupPart, PaintedPlace>> = {
  bird: { right: 120, down: -14, size: 0.85 },
  deer: { right: 118, down: 58, size: 0.58 },
  small: { right: 98, down: 90, size: 0.56 },
};

export function placedAnimalsOf(
  group: AnimalGroup,
  room: EventRoom,
): ReadonlyArray<PlacedEventPart> {
  if (room === "whole tile") {
    return FROM_BACK_TO_FRONT.map((part) => {
      const { animal, right, facing } = group[part];
      const place = { right, down: FEET_BEHIND_THE_BOARD[part], size: 1 };
      return { painting: animal, place, isMirrored: facing === "left" };
    });
  }
  const side = room === "left side" ? -1 : 1;
  const places = room === "both sides" ? BESIDE_THE_BOARD : ON_ONE_SIDE;
  return FROM_BACK_TO_FRONT.map((part) => {
    const place = { ...places[part], right: side * places[part].right };
    return { painting: group[part].animal, place, isMirrored: place.right > 0 };
  });
}
