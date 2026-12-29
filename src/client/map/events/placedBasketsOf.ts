import type { PaintedPlace } from "../paintings/PaintedPlace";
import type { BasketPair } from "./BasketPair";
import type { EventRoom } from "./EventRoom";
import type { PlacedEventPart } from "./PlacedEventPart";

type BasketPlaces = { readonly big: PaintedPlace; readonly small: PaintedPlace };

const BEHIND_THE_BOARD: BasketPlaces = {
  big: { right: 6, down: -44, size: 1 },
  small: { right: 66, down: -38, size: 0.57 },
};
const BESIDE_THE_BOARD: BasketPlaces = {
  big: { right: 112, down: 82, size: 0.72 },
  small: { right: -104, down: 88, size: 0.48 },
};
const ON_ONE_SIDE: BasketPlaces = {
  big: { right: 116, down: 56, size: 0.6 },
  small: { right: 99, down: 90, size: 0.4 },
};

function placesIn(room: EventRoom): BasketPlaces {
  if (room === "whole tile") {
    return BEHIND_THE_BOARD;
  }
  return room === "both sides" ? BESIDE_THE_BOARD : ON_ONE_SIDE;
}

function sideOf(room: EventRoom, { smallIsOn }: BasketPair): 1 | -1 {
  switch (room) {
    case "whole tile":
      return smallIsOn === "right" ? 1 : -1;
    case "both sides":
      return smallIsOn === "right" ? -1 : 1;
    case "left side":
      return -1;
    case "right side":
    case "none":
      return 1;
  }
}

export function placedBasketsOf(pair: BasketPair, room: EventRoom): ReadonlyArray<PlacedEventPart> {
  const places = placesIn(room);
  const side = sideOf(room, pair);
  return (["big", "small"] as const).map((size) => ({
    painting: `basket-${pair[size]}`,
    place: { ...places[size], right: side * places[size].right },
    isMirrored: false,
  }));
}
