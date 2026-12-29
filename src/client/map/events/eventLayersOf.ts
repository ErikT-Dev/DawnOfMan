import type { EventSpot } from "../../../shared/EventSpot";
import type { HexKey } from "../../../shared/HexKey";
import { PAINTED_PLACES } from "../paintings/PAINTED_PLACES";
import type { PaintedPlace } from "../paintings/PaintedPlace";
import { PAINTING_RENDER_ORDERS } from "../paintings/PAINTING_RENDER_ORDERS";
import { ANIMAL_VERSIONS } from "./ANIMAL_VERSIONS";
import { BASKET_VERSIONS } from "./BASKET_VERSIONS";
import { EVENT_EDGE_PAINTINGS } from "./EVENT_EDGE_PAINTINGS";
import { eventEdgePlaceOf } from "./eventEdgePlaceOf";
import type { EventRoom } from "./EventRoom";
import { eventVersionAt } from "./eventVersionAt";
import { placedAnimalsOf } from "./placedAnimalsOf";
import { placedBasketsOf } from "./placedBasketsOf";
import type { PlacedEventPart } from "./PlacedEventPart";
import { STORM_PAINTINGS } from "./STORM_PAINTINGS";
import { stormSkyOf } from "./stormSkyOf";

type EventOnTile = {
  readonly at: HexKey;
  readonly spot: EventSpot;
  readonly room: EventRoom;
  readonly isSettled: boolean;
  readonly isSelected: boolean;
};

type EventLayer = PlacedEventPart & { readonly layerOrder: number };

function layerOf(painting: string, place: PaintedPlace, layerOrder: number): EventLayer {
  return { painting, place, isMirrored: false, layerOrder };
}

function standingOn({ at, spot, room }: EventOnTile): ReadonlyArray<PlacedEventPart> {
  return spot === "Plenty"
    ? placedBasketsOf(eventVersionAt(at, BASKET_VERSIONS), room)
    : placedAnimalsOf(eventVersionAt(at, ANIMAL_VERSIONS), room);
}

export function eventLayersOf(event: EventOnTile): ReadonlyArray<EventLayer> {
  const { at, spot, room, isSettled, isSelected } = event;
  const { storm, eventEdge, eventUnderPieces, eventBesidePieces, stormSky } =
    PAINTING_RENDER_ORDERS;
  if (spot === "Inhospitable") {
    const clouds = eventVersionAt(at, STORM_PAINTINGS);
    return [
      layerOf(clouds, PAINTED_PLACES.wholeTile, storm),
      layerOf(stormSkyOf(clouds), PAINTED_PLACES.wholeTile, stormSky),
    ];
  }
  const orders = room === "none" ? eventUnderPieces : eventBesidePieces;
  const standing = standingOn(event).map((part, index) => ({
    ...part,
    layerOrder: orders[index] ?? orders[0],
  }));
  const edgePlace = eventEdgePlaceOf(isSettled, isSelected);
  return [layerOf(EVENT_EDGE_PAINTINGS[spot], edgePlace, eventEdge), ...standing];
}
